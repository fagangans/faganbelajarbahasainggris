// Normalize pen trajectories to a 16×16 grid without joining pen lifts.
export function bounds(points) {
  let x=Infinity,y=Infinity,r=-Infinity,b=-Infinity
  for(const p of points){ x=Math.min(x,p.x); y=Math.min(y,p.y); r=Math.max(r,p.x); b=Math.max(b,p.y) }
  return {x,y,r,b,w:r-x,h:b-y,cx:(x+r)/2,cy:(y+b)/2}
}
export function raster(paths){
  const box=bounds(paths.flat()), scale=13/Math.max(box.w,box.h,1)
  const data=new Float32Array(256)
  for(const pts of paths){
    let x,y
    for(const p of pts){
      const u=7.5+(p.x-box.cx)*scale,v=7.5+(p.y-box.cy)*scale
      x??=u;y??=v
      const n=Math.max(1,Math.ceil(Math.hypot(u-x,v-y)*2))
      for(let i=0;i<=n;i++){
        const a=x+(u-x)*i/n,b=y+(v-y)*i/n
        for(let j=Math.floor(a);j<=Math.ceil(a);j++)for(let k=Math.floor(b);k<=Math.ceil(b);k++){
          const idx=j+16*k
          data[idx]=Math.max(data[idx],1-0.7*((a-j)**2+(b-k)**2))
        }
      }
      x=u;y=v
    }
  }
  return data
}

// Low-pass filter: attenuate small jitter more than deliberate long movements.
// Preserve endpoints and short gestures. The recognizer always receives unfiltered coordinates.
export function smooth(points) {
  if(points.length<4)return points
  let last=points[0]
  return points.map((p,i)=>{
    if(!i || i===points.length-1)return p
    const d=Math.hypot(p.x-last.x,p.y-last.y)
    const mix=.32+.68*Math.min(1,d/8)
    last={x:last.x+(p.x-last.x)*mix,y:last.y+(p.y-last.y)*mix}
    return last
  })
}
