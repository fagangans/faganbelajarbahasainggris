import test from 'node:test'
import assert from 'node:assert/strict'
import {geometry,recognize,recentLine} from '../src/utils/smartInk.js'
const pen=(...pts)=>({tool:'pen',inkTime:100,points:pts.map(([x,y])=>({x,y}))})
const oval=pen(...Array.from({length:33},(_,i)=>[100+60*Math.cos(i*Math.PI/16),100+48*Math.sin(i*Math.PI/16)]))
const expr=[pen([0,0],[2,48]),pen([15,24],[47,24]),pen([31,9],[31,40]),pen([60,8],[67,2],[80,1],[89,7],[89,16],[85,23],[62,47],[93,47]),pen([107,17],[140,17]),pen([107,30],[140,30])]
test('open expression and wrong result stay unchanged',()=>{
 const result=recognize(expr)
 assert.equal(result.candidates[0],'1+2=')
 assert.ok(result.auto)
 const five=pen([184,0],[154,0],[153,20],[168,17],[181,23],[184,36],[178,45],[163,49],[152,44])
 assert.equal(recognize([...expr,five]).candidates[0],'1+2=5')
})
test('geometric fit keeps original path and asks for zero',()=>{
 const o=geometry(oval)
 assert.equal(o.tool,'ellipse')
 assert.equal(o.originalPoints,oval.points)
 assert.equal(recognize([oval]).auto,false)
})
test('separate lines, retain tiny dot and merge formula continuation',()=>{
 assert.equal(recentLine([pen([100,250],[200,250]),...expr]).length,6)
 assert.equal(geometry(pen([1,1])).points.length,1)
 assert.equal(recentLine([{tool:'math',points:[{x:0,y:0},{x:140,y:48}],raw:expr,inkTime:90},pen([155,0],[155,40])]).length,7)
})
test('arrow and stacked operands require no answer data',()=>{
 assert.equal(geometry(pen([0,0],[100,0],[80,12],[100,0],[80,-12])).tool,'polygon')
 const f=recognize([pen([0,0],[0,18]),pen([-12,24],[12,24]),pen([0,30],[0,50])])
 assert.equal(f.auto,false)
 assert.deepEqual(f.candidates,['(1)/(1)','(1)-(1)'])
})
test('mouse sample at laptop spacing',()=>{
 const raw=[[[20,30],[27,23],[27,60]],[[45,42],[65,42]],[[55,32],[55,52]],[[80,30],[86,24],[99,25],[103,31],[101,38],[80,59],[104,59]],[[120,37],[140,37]],[[120,47],[140,47]]].map(a=>pen(...a))
 const r=recognize(recentLine(raw))
 assert.equal(r.candidates[0],'1+2=')
 assert.equal(r.auto,true)
})
import {scratchpadKey} from '../src/utils/osnWorkspaceKeys.js'
test('legacy first attempt is readable and retry is isolated',()=>{
 const key=(user,retry)=>scratchpadKey(user,{id:'L'},{startedAt:123},{id:'Q'},retry)
 assert.equal(key('a',false),'["a","L",123,"Q"]')
 assert.notEqual(key('a',true),key('a',false))
 assert.notEqual(key('b',true),key('a',true))
})
test('rough open circle, rectangle, triangle, diagonal',()=>{
 const loop=pen(...Array.from({length:31},(_,i)=>[70+(32+i%4)*Math.cos(i*.2),60+(32+i%5)*Math.sin(i*.2)]))
 assert.equal(geometry(loop).tool,'ellipse')
 assert.equal(geometry(pen([0,0],[50,0],[50,30],[0,30],[0,0])).tool,'rectangle')
 assert.equal(geometry(pen([0,0],[40,1],[80,0],[70,35],[63,70],[32,35],[1,2])).tool,'polygon')
 assert.equal(geometry(pen([0,0],[50,51],[100,100])).tool,'line')
})
import {smooth} from '../src/utils/inkRaster.js'
test('adaptive smoothing preserves fast segments, taps and raw samples',()=>{
 const p=pen([0,0],[1,1],[2,-1],[20,15],[30,30]).points
 const copy=structuredClone(p),result=smooth(p)
 assert.deepEqual(copy,p)
 assert.ok(result[1].y<1)
 assert.deepEqual(result.at(-1),p.at(-1))
 assert.deepEqual(result[3],p[3])
 assert.deepEqual(smooth([p[0]]),[p[0]])
})
test('leading slash versus slanted one is never auto-replaced',()=>{
 const result=recognize([pen([-20,49],[1,0]),...expr.slice(1)])
 assert.ok(!result.auto)
 assert.ok(result.candidates.includes('1+2='))
})
