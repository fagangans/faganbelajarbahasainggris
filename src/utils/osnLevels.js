import { exercises } from '../data/osnCurriculum';
import lessons from '../data/osnLessons';
import resources from '../data/osnResources.json';

const LEVEL_SIZE = 8;
const PROGRESS_KEY = 'beltim-mat-levels-v1';
const QUESTION_LOG_KEY = 'beltim-mat-v1';
const standaloneUnits = [2, 3, 6, 9, 12, 13, 16, 16];

function unitFor(question) {
  return question.unit ?? standaloneUnits[Number(question.id.slice(1)) - 1];
}

const legacyOrder = exercises
  .map((question) => question.unit ? question : { ...question, unit: unitFor(question) })
  .sort((left, right) => left.unit - right.unit);
const orderedQuestions = [...legacyOrder].sort((a, b) => a.unit - b.unit || a.difficulty - b.difficulty);
const levelGroups = Array.from({ length: orderedQuestions.length / LEVEL_SIZE }, (_, index) => {
  const number = index + 1;
  const questions = orderedQuestions.slice(index * LEVEL_SIZE, number * LEVEL_SIZE);
  const units = [...new Set(questions.map(({ unit }) => unit))];
  const field = questions[0].field;
  questions.sort((a, b) => a.difficulty - b.difficulty);
  const title = units.map((unit) => lessons[unit - 1][0]).join(' · ');

  return { id: `osn-level-${String(number).padStart(2, '0')}`, number, title, questions, units, field };
});

// Each external problem points to a particular original exercise with a related technique.
const archiveCompanions = {
  'osnk-2024-5': 'bank-bilangan-117',
  'osnk-2024-7': 'bank-geometri-52',
  'osnk-2024-9': 'bank-bilangan-4',
  'seamo-paper-e-3': 'bank-aljabar-92',
  'seamo-paper-e-5': 'bank-bilangan-125',
  'seamo-paper-f-2': 'bank-geometri-26',
  'amo-mock-10-11-12-2': 'bank-bilangan-1',
  'amo-mock-10-11-12-19': 'bank-geometri-79',
  'amo-mock-10-11-12-22': 'bank-aljabar-122',
  'osn-national-2024-1': 'bank-aljabar-16',
  'osn-national-2024-2': 'bank-bilangan-11',
};

export const archiveReferences = resources.problems.map((problem) => {
  const questionId = archiveCompanions[problem.id];
  const level = levelGroups.find(({ questions }) => questions.some(({ id }) => id === questionId));
  const source = resources.sources.find(({ id }) => id === problem.sourceId);
  const subtopic = level.questions.find(({ id }) => id === questionId).title;

  return { ...problem, questionId, levelId: level.id, subtopic, publisher: source.publisher, official: source.official };
});

export const osnLevels = levelGroups.map((level) => ({
  ...level,
  references: archiveReferences.filter(({ levelId }) => levelId === level.id),
}));

const levelsById = new Map(osnLevels.map((level) => [level.id, level]));

// A session in progress keeps the set that the student originally started.
export function levelForSession(levelId, session) {
  const level = levelsById.get(levelId);
  if (!level || !session || session.completedAt !== null) return level;
  const offset = (level.number - 1) * LEVEL_SIZE;
  const questions = session.questionIds
    ? session.questionIds.map(id => questionsById.get(id))
    : legacyOrder.slice(offset, offset + LEVEL_SIZE);
  return { ...level, questions };
}

const questionsById = new Map(orderedQuestions.map(question => [question.id, question]));

function readObject(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  } catch {
    return {};
  }
}

function writeObject(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Practice remains usable when browser storage is unavailable.
  }
}

export function readQuestionLog() {
  return readObject(QUESTION_LOG_KEY);
}

export function recordQuestionResult(questionId, correct, needsHelp = false) {
  const log = readQuestionLog();
  const old = log[questionId] ?? {};
  const next = {
    ...log,
    [questionId]: {
      ...old,
      done: Boolean(old.done || correct),
      review: !correct || needsHelp,
      reviewAfter: correct && needsHelp ? Date.now() + 86_400_000 : null,
      errors: (old.errors ?? 0) + Number(!correct),
    },
  };
  writeObject(QUESTION_LOG_KEY, next);
  return next;
}

export function readLevelProgress() {
  const { sessions, results } = readObject(PROGRESS_KEY);
  return { sessions: sessions ?? {}, results: results ?? {} };
}

export function writeLevelProgress(progress) {
  writeObject(PROGRESS_KEY, progress);
}

export function getLevelStatus(level, progress) {
  if (progress.results[level.id]) return 'completed';
  const previous = osnLevels[level.number - 2];
  return !previous || progress.results[previous.id] ? 'available' : 'locked';
}

export function startLevel(progress, levelId, { restart = false, durationSeconds = null, now = Date.now() } = {}) {
  const level = levelsById.get(levelId);
  if (!level || getLevelStatus(level, progress) === 'locked') return progress;
  if (progress.sessions[levelId] && !restart) return progress;

  const expiresAt = Number.isFinite(durationSeconds) && durationSeconds > 0 ? now + durationSeconds * 1000 : null;
  const session = { questionIds: level.questions.map(question => question.id), answers: {}, startedAt: now, expiresAt, completedAt: null };
  return { ...progress, sessions: { ...progress.sessions, [levelId]: session } };
}

export function nextTurn(level, session) {
  if (!session || session.completedAt !== null) return null;
  const answers = session.answers;
  const index = level.questions.findIndex(({ id }) => !answers[id]);
  if (index !== -1) return { index, retry: false, position: index, size: level.questions.length };

  const misses = level.questions.filter(({ id }) => answers[id].first || !answers[id].correct);
  const position = misses.findIndex(({ id }) => !answers[id].first);
  if (position === -1) return null;
  return { index: level.questions.indexOf(misses[position]), retry: true, position, size: misses.length };
}

export function scoreLabel({ score, total }) {
  return `${score}/${total} · ${(100 * score / total).toLocaleString('id-ID')}%`;
}

export function finishLevel(progress, levelId, { now = Date.now() } = {}) {
  const session = progress.sessions[levelId];
  const level = levelForSession(levelId, session);
  if (!level || !session || session.completedAt !== null) return progress;

  const total = level.questions.length;
  if (nextTurn(level, session)) return progress;

  const timedOut = session.expiresAt !== null && now >= session.expiresAt;
  const answers = { ...session.answers };
  const score = level.questions.filter(({ id }) => answers[id]?.correct).length;
  const result = { answers, score, total, completedAt: now, timedOut };
  return {
    sessions: { ...progress.sessions, [levelId]: { ...session, completedAt: now } },
    results: { ...progress.results, [levelId]: result },
  };
}

export function submitLevelAnswer(progress, levelId, questionId, { correct, answer, hintsUsed = 0, skipped = false, retry = false, now = Date.now() }) {
  const session = progress.sessions[levelId];
  const level = levelForSession(levelId, session);
  if (!level || !session || session.completedAt !== null) return progress;
  const turn = nextTurn(level, session);
  if (!turn || turn.retry !== retry || level.questions[turn.index].id !== questionId ||
      typeof correct !== 'boolean' || (skipped && correct)) return progress;

  const entry = { correct, answer, hintsUsed, skipped };
  if (retry) entry.first = session.answers[questionId];
  const answers = { ...session.answers, [questionId]: entry };
  const updated = { ...progress, sessions: { ...progress.sessions, [levelId]: { ...session, answers } } };
  return finishLevel(updated, levelId, { now });
}
