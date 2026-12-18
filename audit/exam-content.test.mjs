import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import bank from '../src/data/exams/sourceBank.js';
import keys from '../src/data/exams/sourceFeedback.js';
import guide from '../src/data/exams/sourceGuide.js';
import { curriculum, exercise, originalFeedback, sessions, skills, stages } from '../src/data/exams/curriculum.js';
import { satVariant } from '../src/data/exams/expansion.js';
import { addAttempt, answerCorrect, emptyProgress, getReview, mastery, progressKey, readProgress, reviewAttempt, saveProgress } from '../src/data/exams/progress.js';

test('56 sessions follow 8 source weeks, scheduled days and prerequisite order', () => {
  assert.equal(sessions.length,56);
  assert.equal(new Set(sessions.map((session) => session.id)).size,56);
  assert.equal(stages.length,8);
  for (const [program,weeks] of Object.entries(curriculum)) {
    assert.deepEqual(weeks.map((week) => week.week),[1,2,3,4,5,6,7,8]);
    for (const week of weeks) {
      assert.deepEqual(week.sessions.map((session) => session.day),program === 'sat'
        ? ['Senin','Rabu','Jumat'] : ['Selasa','Kamis','Sabtu','Minggu']);
      for (const session of week.sessions) {
        assert.equal(session.duration,45);
        for (const id of session.requires) assert.ok(sessions.find((prior) => prior.id === id && prior.week < session.week));
        assert.ok(session.exercises.length > 0);
        assert.equal(new Set(session.exercises).size,session.exercises.length);
      }
    }
  }
  assert.deepEqual(curriculum.sat[0].sessions[0].exercises,['SAT-007','SAT-008','SAT-001','SAT-002']);
  assert.deepEqual(curriculum.sat[0].sessions[1].exercises,['SAT-021','SAT-022','SAT-023']);
});

test('all references, original/source separation, option keys and word limits', () => {
  const ids = new Set([...Object.keys(bank),...sessions.flatMap((session) => session.exercises)]);
  assert.equal(Object.keys(bank).filter((id) => /^SAT-\d+$/.test(id)).length,40);
  assert.equal(Object.keys(bank).filter((id) => /^R[AB]\d+$/.test(id)).length,14);
  assert.equal(Object.keys(bank).filter((id) => /^L\d+$/.test(id)).length,24);
  assert.equal(Object.values(bank).filter((item) => item.type === 'open').length,5);
  assert.equal(new Set(Object.values(bank).filter((item) => item.id.startsWith('SAT-')).map((item) => item.skill)).size,29);
  assert.equal(guide.pages[43],undefined);
  for (const id of ids) {
    const item = exercise(id);
    const key = keys[id] ?? originalFeedback(id);
    assert.equal(item.id,id);
    assert.ok(skills[item.skill],id);
    assert.ok(item.question && key.why,id);
    assert.equal('answers' in item,false);
    assert.equal('why' in item,false);
    if (item.type === 'open') {
      assert.ok(key.model.length > 0,id);
      assert.equal(key.answers,undefined);
    } else {
      for (const answer of key.answers) assert.equal(answerCorrect(item,key.answers,answer), true, id);
    }
    if (item.options) {
      assert.equal(new Set(Object.values(item.options)).size,Object.keys(item.options).length,id);
      assert.ok(key.answers.every((answer) => item.options[answer]),id);
    }
  }
  assert.equal(guide.passages.RA.length,3);
  assert.equal(guide.passages.RB.length,3);
  assert.deepEqual(bank.W1.table[4],['Thursday','210','300']);
  assert.equal(answerCorrect(bank.RA07, keys.RA07.answers,'tree canopies'),false);
  assert.equal(answerCorrect(bank.L02, keys.L02.answers,'JANUARY 8'),true);
  assert.equal(answerCorrect(bank.L03, keys.L03.answers,'16:15'),true);
  for (const session of sessions.filter((item) => item.audio)) {
    assert.ok(existsSync(new URL(`../public/garuda/listening/${session.audio}.mp3`,import.meta.url)),session.id);
  }
});

test('representative generated math answers have the expected values', () => {
  const checks = {
    M01:13, M02:13, M03:13, M04:14, M05:'x < 13', M06:'13x²', M07:10,
    M08:13, M09:13, M10:104, M11:14, M12:-3, M13:'5/13', M14:56,
    M16:2197, M17:32, M18:'3/5', M19:'169π/4',
  };
  for (const [topic,value] of Object.entries(checks)) {
    const item = satVariant(topic,7);
    assert.equal(item.options[item.answers[0]],String(value));
  }
});

test('SAT/IELTS and accounts use isolated persistence; first answer is preserved', () => {
  const storage = new Map();
  storage.setItem = storage.set.bind(storage);
  storage.getItem = storage.get.bind(storage);
  const keys = [progressKey('sat','a'),progressKey('ielts','a'),progressKey('sat','b')];
  assert.equal(new Set(keys).size,3);
  const attempt = { session:'sat-1-math',item:'SAT-021',skill:'M01',at:1000,correct:false };
  const state = addAttempt(emptyProgress(),attempt);
  assert.equal(addAttempt(state,{...attempt,correct:true}),state);
  assert.ok(saveProgress(storage,keys[0],state));
  assert.deepEqual(readProgress(storage,keys[0]),state);
  for (const key of keys.slice(1)) assert.deepEqual(readProgress(storage,key),emptyProgress());
});

test('two separated reasoned variants and resetting a missed review', () => {
  const start = 1000;
  const day = 86400000;
  const item = 'SAT-021';
  const state = addAttempt(emptyProgress(),{ session:'sat-1-math', item, skill:'M01',at:start,correct:false });
  assert.equal(getReview(state.reviews[item],start).due,start+day);
  assert.equal(reviewAttempt(state,item,true,'Correct evidence',start),state);
  const first = reviewAttempt(state,item,true,'Correct evidence',start+day);
  assert.equal(getReview(first.reviews[item],start+day).due,start+3*day);
  const missed = reviewAttempt(first,item,false,'',start+3*day);
  assert.equal(missed.reviews[item].originalStarted,start);
  assert.equal(getReview(missed.reviews[item],start+3*day).due,start+4*day);
  const mastered = reviewAttempt(first,item,true,'Correct evidence',start+3*day);
  assert.equal(mastered.reviews[item].mastered,true);
});

test('mastery counts only fresh evidence and two comparable sets', () => {
  let state = emptyProgress();
  for (const session of ['s1','s2']) for (let i=1;i<=5;i++) {
    state = addAttempt(state,{ session,item:`${session}-${i}`,skill:'R01',correct:i !== 1,kind:'timed' });
  }
  assert.deepEqual(mastery(state,'R01'),{ sets:2,passed:2 });
  assert.deepEqual(mastery(state,'R03'),{ sets:0,passed:0 });
});
