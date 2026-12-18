// Artificial layouts using UCI test digits and synthetic operators, not natural full expressions.
import { readFileSync } from 'node:fs'
import { recognize } from '../src/utils/smartInk.js'
import { bounds } from '../src/utils/inkRaster.js'
const samples=Array.from({length:10},()=>[])
for(const s of readFileSync('../test','utf8').split('.SEGMENT DIGIT').slice(1)){
 const paths=s.split('.PEN_DOWN').slice(1).map(l=>l.split('.PEN_UP')[0].trim().split(/\n/).map(row=>{
   const [x,y]=row.trim().split(/\s+/).map(Number)
   return {x,y:-y}
 }))
 samples[+s.match(/"(\d)"/)[1]].push(paths)
}
const ops={'+':[[[0,25],[26,25]],[[13,12],[13,38]]],'-':[[[0,25],[26,25]]],'=':[[[0,19],[26,19]],[[0,31],[26,31]]],'/':[[[0,49],[24,0]]],',':[[[0,47],[1,48],[0,51],[-2,54]]]}
for(const expected of ['1+2=','1+2=3','1+2=5','12+34=46','100-25','-12','3/4','0,75','12345']){
 let auto=0,wrong=0,offered=0
 for(let n=0;n<50;n++){
  const raw=[]
  let offset=0
  for(const ch of expected){
   const op=ops[ch]
   const paths=op?op.map(path=>path.map(([x,y])=>({x,y}))):samples[+ch][n]
   const box=bounds(paths.flat()),scale=op?1:50/box.h
   for(const path of paths)raw.push({tool:'pen',points:path.map(p=>({x:offset+(p.x-box.x)*scale,y:(p.y-(op?0:box.y))*scale}))})
   offset+=box.w*scale+14
  }
  const result=recognize(raw)
  if(result?.auto){auto++;if(result.candidates[0]!==expected)wrong++}
  if(result?.candidates.includes(expected))offered++
 }
 console.log(expected,{auto,wrong,offered})
}
