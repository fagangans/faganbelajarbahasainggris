import assert from 'node:assert/strict';
import { createServer } from 'vite';

const server = await createServer({ server: { middlewareMode: true } });
try {
  const { osnLevels, startLevel, nextTurn, submitLevelAnswer, getLevelStatus } =
    await server.ssrLoadModule('/src/utils/osnLevels.js');
  for (const [first, retry] of [[true,false],[false,true],[false,false]]) {
    let state = { results: {}, sessions: {} };
    for (const level of osnLevels) {
      const id = level.id;
      state = startLevel(state, id);
      for (let n = 0; n < (first ? 8 : 16); n++) {
        const turn = nextTurn(level, state.sessions[id]);
        assert.equal(turn.retry, n >= 8);
        const question = level.questions[turn.index];
        const input = { correct: turn.retry ? retry : first, retry: turn.retry };
        state = submitLevelAnswer(state, id, question.id, input);
        assert.equal(submitLevelAnswer(state, id, question.id, input), state);
        if (!state.results[id] && level.number < osnLevels.length)
          assert.equal(getLevelStatus(osnLevels[level.number], state), 'locked');
      }
      assert.equal(state.results[id].score, first || retry ? 8 : 0);
    }
  }
  console.log('PASS', osnLevels.length, 'levels × 3 paths');
} finally {
  await server.close();
}
