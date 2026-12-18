import {bounds,raster} from './inkRaster.js'
import weights from './inkWeights.json' with {type:'json'}
import {snapStroke} from './osnScratchpad.js'

export function predict(data){
  for(const {w,b} of weights){
    data=w.map((row,i)=>{
      let v=b[i]
      for(let j=0;j<row.length;j++) v+=row[j]*data[j]
      return row.length===256?Math.max(0,v):v
    })
  }
  const peak=Math.max(...data),sum=data.reduce((s,v)=>s+Math.exp(v-peak),0)
  return data.map((v,i)=>({text:String(i),score:Math.exp(v-peak)/sum})).sort((a,b)=>b.score-a.score)
}

const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
function straight(pts){
  const a=pts[0],b=pts.at(-1),d=dist(a,b)
  return d>6 && pts.every(p=>Math.abs((p.x-a.x)*(b.y-a.y)-(p.y-a.y)*(b.x-a.x))/d<Math.max(2,d*.072)) &&
    pts.every(p=>dist(a,p)+dist(b,p)<1.12*d)
}
export function geometry(s){
  const p=s.points,a=p[0],z=p.at(-1),box=bounds(p)
  const {w,h,cx,cy}=box
  if(straight(p)){
    const end={...z}
    if(h<w*.12) end.y=a.y
    if(w<h*.12) end.x=a.x
    return {...s,tool:'line',originalPoints:p,points:[a,end]}
  }
  // Arrow drawn from tail to tip and back along the two wings.
  if(p.length>=5){
    const tip=p.reduce((f,q)=>dist(a,q)>dist(a,f)?q:f,a)
    const length=dist(a,tip), i=p.indexOf(tip)
    if(length>30 && i>0 && i<p.length-2 && straight(p.slice(0,i+1))){
      const ux=(tip.x-a.x)/length,uy=(tip.y-a.y)/length
      const tail=p.slice(i+1)
      const side=tail.map(q=>(q.y-tip.y)*ux-(q.x-tip.x)*uy)
      const depth=tail.map(q=>(tip.x-q.x)*ux+(tip.y-q.y)*uy)
      const wing=Math.max(...side),other=-Math.min(...side)
      const d=Math.max(...depth)
      if(Math.min(wing,other)>.045*length && Math.max(wing,other)<.4*length &&
        d>.08*length && d<.48*length && Math.min(...depth)>-1 && dist(z,tip)<length*.5){
        const point=k=>({x:tip.x-d*ux-k*uy,y:tip.y-d*uy+k*ux})
        const wingSize=(wing+other)/2
        return {...s,tool:'polygon',points:[a,tip,point(wingSize),tip,point(-wingSize)],originalPoints:p}
      }
    }
  }
  const snapped=snapStroke(s)
  if(snapped.tool==='polygon'){
    const v=snapped.points
    if(v.length===5 && v.every(q=>Math.abs(Math.abs(q.x-cx)-w/2)<w*.16 && Math.abs(Math.abs(q.y-cy)-h/2)<h*.16)){
      const square=Math.abs(w-h)<Math.max(w,h)*.12
      return {...snapped,tool:'rectangle',points:[{x:box.x,y:box.y},{x:box.r,y:box.y+(square?w:h)}]}
    }
    return snapped
  }
  if(p.length>=8 && Math.min(w,h)>10 && dist(a,z)<.32*Math.max(w,h)){
    const err=p.map(q=>Math.abs(Math.hypot(2*(q.x-cx)/w,2*(q.y-cy)/h)-1))
    const length=p.slice(1).reduce((n,q,i)=>n+dist(q,p[i]),0)
    if(Math.max(...err)<.38 && err.reduce((n,e)=>n+e,0)/p.length<.145 && length>1.23*(w+h)&&length<2*(w+h)){
      const round=Math.abs(w-h)<.19*Math.max(w,h),rx=round?(w+h)/4:w/2,ry=round?rx:h/2
      return {...s,tool:'ellipse',points:[{x:cx-rx,y:cy-ry},{x:cx+rx,y:cy+ry}],originalPoints:p}
    }
  }
  return snapped
}

function classify(group,size){
  const paths=group.map(s=>s.points), box=bounds(paths.flat())
  const token=(text,alt='',uncertain=false)=>({...box,text,alt,uncertain})
  const lines=paths.map(p=>{
    const {w,h}=bounds(p)
    if(Math.max(w,h)<size*.14)return '.'
    if(!straight(p))return '?'
    if(h<w*.23)return '-'
    if(w<h*.25)return '1'
    return (p.at(-1).x-p[0].x)*(p.at(-1).y-p[0].y)<0?'/':'\\'
  }).sort().join('')
  if(lines==='?' && box.h>box.w*2.6){
    const path=paths[0],first=path[0],last=path.at(-1)
    const peak=path.findIndex(q=>q.y===box.y)
    if(peak>0 && first.x<box.cx && first.y<box.y+.35*box.h && last.y===box.b &&
      last.x>box.cx && straight(path.slice(peak)))return token('1','l')
  }
  if(lines==='?' && box.h>box.w*2.1 && box.w>box.h*.18){
    const pts=paths[0], mid=pts[Math.floor(pts.length/2)]
    if(Math.abs(pts[0].x-pts.at(-1).x)<box.w*.35 && Math.abs(pts[0].y-pts.at(-1).y)>.87*box.h){
      const left=mid.x<box.cx
      return token(left?'(':')',left?'1':'7',true)
    }
  }
  if(lines==='-1')return token('+')
  if(lines==='--')return token('=')
  if(lines==='/\\')return token('×','x',true)
  if(lines==='-..')return token('÷')
  if(lines==='-')return token('-')
  if(lines==='1')return token('1','l')
  if(lines==='/')return token('/')
  if(lines==='.')return token('.',',',true)
  if(group.length===1 && geometry(group[0]).tool==='ellipse')return token('0','O')
  if(box.h<size*.24 || box.w>box.h*1.7 || group.length>3)return null
  const [first,next]=predict(raster(paths))
  if(first.score<.68)return null
  return token(first.text,next.text,first.score<.99)
}

export function recognize(raw){
  const all=bounds(raw.flatMap(s=>s.points))
  if(all.h<10)return null
  // A long horizontal bar can separate stacked operands or represent subtraction.
  for(const bar of raw){
    const line=bounds(bar.points)
    if(line.w<all.w*.73 || line.h>line.w*.13 || !straight(bar.points))continue
    const top=raw.filter(s=>bounds(s.points).b<line.y)
    const bottom=raw.filter(s=>bounds(s.points).y>line.b)
    if(!top.length||!bottom.length||top.length+bottom.length+1!==raw.length)continue
    const num=recognize(top), den=recognize(bottom)
    if(num&&den){
      const [a]=num.candidates,[b]=den.candidates
      return {candidates:['('+a+')/('+b+')','('+a+')-('+b+')'],auto:false,box:all}
    }
  }
  const groups=[]
  for(const stroke of [...raw].sort((a,b)=>bounds(a.points).x-bounds(b.points).x)){
    const box=bounds(stroke.points), last=groups.at(-1)
    const prior=last&&bounds(last.flatMap(s=>s.points))
    if(last && (box.x<prior.r-Math.min(box.w,prior.w)*.18 || Math.abs(box.cx-prior.cx)<all.h*.11))last.push(stroke)
    else groups.push([stroke])
  }
  const tokens=groups.map(g=>classify(g,all.h))
  if(tokens.some(t=>!t))return null
  const lone=tokens.length===1
  // A slanted one can look like division. Never silently invent an operand.
  for(const [i,t] of tokens.entries()){
    if(t.text==='/' && (!/^[0-9)]$/.test(tokens[i-1]?.text??'') || !/^[0-9(]$/.test(tokens[i+1]?.text??''))){
      t.alt='1'; t.uncertain=true
    }
  }
  if(lone && ['-','/','.'].includes(tokens[0].text))return null
  if(lone && tokens[0].text==='1' && all.h>105)return null
  const raised=tokens.findIndex((t,i)=>i>0 && t.h<all.h*.68 && /[0-9]/.test(t.text) && t.b<all.y+.68*all.h)
  const text=tokens.map(t=>t.text).join('')
  if(raised>=1){
    const formatted=tokens.map((t,i)=>i===raised?'^{'+t.text+'}':t.text).join('')
    return {candidates:[formatted,text],auto:false,box:all}
  }
  if(text.includes('×') && /^\d+(×\d+)+=?$/.test(text))for(const t of tokens)if(t.text==='×')t.uncertain=false
  const ambiguous=tokens.find(t=>t.uncertain)??(lone?tokens[0]:null)
  const candidates=[text]
  if(ambiguous?.alt)candidates.push(tokens.map(t=>t===ambiguous?t.alt:t.text).join(''))
  return {candidates,auto:!ambiguous && /\d/.test(text) && !/[+×÷=]{2}/.test(text),box:all}
}

// Revisit the last connected line only, allowing continuation of a typeset expression.
export function recentLine(strokes){
  const items=[]
  for(const s of [...strokes].reverse()){
    if(!s.inkTime || (items.length && (items[0].inkTime-s.inkTime>11000 || items[0].color!==s.color)))break
    if(items.length){
      const a=bounds(items.flatMap(o=>o.points)),b=bounds(s.points)
      const gap=Math.max(25,a.h,b.h,Math.min(a.w,b.w))
      if(Math.max(b.x-a.r,a.x-b.r)>gap*.95 || Math.max(b.y-a.b,a.y-b.b)>gap*.54)break
    }
    items.unshift(s)
    if(items.length>=48)break
  }
  return items.flatMap(s=>s.raw??[{...s,tool:'pen',points:s.originalPoints??s.points}])
}
