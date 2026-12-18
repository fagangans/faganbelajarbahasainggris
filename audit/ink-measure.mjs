// Run after ink-data.mjs. No student input is stored or transmitted.
import {readFileSync} from 'node:fs'
import {predict} from '../src/utils/smartInk.js'
const samples=JSON.parse(readFileSync('../test.json'))
const byDigit=Array.from({length:10},()=>({tested:0,right:0}))
let accepted=0, wrong=0
const times=[]
for(const [label,...x] of samples){
 const start=performance.now()
 const [best]=predict(x)
 times.push(performance.now()-start)
 byDigit[label].tested++
 if(+best.text===label)byDigit[label].right++
 if(best.score>=.99){
   accepted++
   if(+best.text!==label)wrong++
 }
}
times.sort((a,b)=>a-b)
console.log({samples:samples.length,correct:byDigit.reduce((s,v)=>s+v.right,0),byDigit,accepted,wrong,p95ms:times[Math.floor(times.length*.95)]})
