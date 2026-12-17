import assert from 'node:assert/strict';
import { createServer } from 'vite';

const server = await createServer({ server: { middlewareMode: true } });
try {
  const { osnLevels, levelForSession, archiveReferences } = await server.ssrLoadModule('/src/utils/osnLevels.js');
  const seen = new Set();
  const lastDifficulty = new Map();
  for (const level of osnLevels) {
    assert.equal(level.questions.length, 8);
    let previous = 0;
    for (const question of level.questions) {
      assert.ok(!seen.has(question.id));
      seen.add(question.id);
      assert.ok(Number.isInteger(question.difficulty) && question.difficulty >= 1 && question.difficulty <= 5);
      assert.ok(question.difficulty >= previous);
      assert.ok(question.difficulty >= (lastDifficulty.get(question.unit) ?? 0));
      previous = question.difficulty;
      lastDifficulty.set(question.unit, previous);
    }
  }
  assert.equal(seen.size, 528);
  assert.equal(lastDifficulty.size, 20);
  const original = levelForSession(osnLevels[0].id, {completedAt: null, answers: {}});
  assert.equal(original.questions[0].id, '0');
  assert.equal(original.questions[1].id, 'bank-bilangan-33');
  for (const ref of archiveReferences)
    assert.ok(osnLevels.find(level => level.id === ref.levelId).questions.some(q => q.id === ref.questionId));
  console.log('528 questions, 66 levels, 20 subtopics and archive links passed');
} finally {
  await server.close();
}
