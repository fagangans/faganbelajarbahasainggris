import {test} from 'node:test'
import assert from 'node:assert/strict'
import {sessions,exercise,originalFeedback} from '../src/data/exams/curriculum.js'
import bank from '../src/data/exams/sourceBank.js'
import keys from '../src/data/exams/sourceFeedback.js'
import {workedExample} from '../src/data/exams/examples.js'
const ids=new Set(sessions.flatMap(s=>s.exercises))
test('entire source bank reachable, unique prompts and correct schedule',()=>{
  const seen=new Set()
  for(const id of Object.keys(bank))assert.ok(ids.has(id),id)
  for(const id of ids){
    const q=exercise(id)
    const prompt=JSON.stringify([q.question,q.passage,q.table])
    assert.ok(!seen.has(prompt),id)
    seen.add(prompt)
    if(q.skill==='M14')for(const [v] of q.question.matchAll(/\d+(?=%)/g))assert.ok(+v<=100,id)
  }
  for(const s of sessions){
    const example=workedExample(s)
    if(example)assert.equal(example.length,3)
    assert.equal(s.duration,45)
  }
})
test('independently computed original SAT math selections',()=>{
 const expected=['7','−2','Fixed fee independent of hours','6','x < −4','7x³','−1','(1, −1)','10%','5','90','Median','−3','3/5','51% to 57%','Students who joined may already have been more motivated.','270','15','15/17','24π']
 expected.forEach((value,i)=>{
   const id='SAT-0'+(21+i)
   assert.equal(bank[id].options[keys[id].answers[0]],value)
 })
})
test('all scheduled generated math keys checked by rule and bounds',()=>{
 for(const id of ids){
   if(!id.startsWith('SAT-X-M'))continue
   const q=exercise(id),value=q.options[originalFeedback(id).answers[0]]
   const nums=q.question.match(/\d+/g).map(Number)
   const [a,b,c,d]=nums
   const expected={
     M01:(c-b)/a,M02:(d-b)/(c-a),M03:a,M04:(c-a)/(b-1),M05:'x < '+b/a,
     M06:Math.sqrt(b)+'x²',M07:a-b,M08:a,M09:a/60,M10:a*(1-b/100),M11:c,
     M12:c-a*b,M13:'5/'+a,M14:a+b,M15:'Students selected their own groups.',
     M16:a**3,M17:c*b/a,M18:'3/5',M19:a*a+'π/4'
   }
   assert.equal(value,String(expected[q.skill]),id+' '+q.question)
 }
})
import {evaluationSet} from '../src/data/exams/curriculum.js'
test('week eight uses measured performance, then freezes selection',()=>{
 const session=sessions.find(s=>s.id==='sat-8-verbal')
 const attempts=['R02','R09','R01','R05'].flatMap((skill,i)=>[0,1,2].map(n=>({session:'sat-7-verbal',skill,correct:n<i})))
 const plan=evaluationSet(session,{cursor:{},attempts})
 assert.deepEqual(plan.evaluation,['R02','R09','R05'])
 assert.deepEqual(evaluationSet(session,{cursor:{[session.id]:{evaluation:plan.evaluation}},attempts:[]}).exercises,plan.exercises)
 assert.deepEqual(evaluationSet(session,{cursor:{},attempts:[]}).exercises,session.exercises)
})
