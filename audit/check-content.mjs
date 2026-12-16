import { readFile, readdir, writeFile, unlink } from 'node:fs/promises';
import assert from 'node:assert/strict';

const base = new URL('../src/data/', import.meta.url);
const dataFile = new URL('.audit-english.mjs', base);
const original = await readFile(new URL('index.js', base), 'utf8');
await writeFile(dataFile, original.replace(/from '(\.\/units\/[^']+)'/g, "from '$1.js'"));
let units;
try {
  ({ default: units } = await import(dataFile));
} finally {
  await unlink(dataFile);
}

const english = {
  units: units.length,
  questions: units.reduce((count, unit) => count + unit.questions.length, 0),
  cards: units.reduce((count, unit) => count + unit.study_cards.length, 0),
  listenSentences: units.reduce((count, unit) => count + (unit.listen_sentences?.length ?? 0), 0),
  rules: units.filter((unit) => unit.key_rule).length,
  mistakes: units.reduce((count, unit) => count + (unit.common_mistakes?.length ?? 0), 0),
  questionTypes: {},
  questionsMissingHint: 0,
  questionsMissingExplanation: 0,
  duplicatePrompts: 0,
};
const clean = (s) => s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const englishPrompts = new Set();
for (const unit of units) {
  for (const question of unit.questions) {
    english.questionTypes[question.type] = (english.questionTypes[question.type] ?? 0) + 1;
    if (!question.hint) english.questionsMissingHint++;
    if (!question.explanation) english.questionsMissingExplanation++;
    const prompt = clean(question.question);
    if (englishPrompts.has(prompt)) english.duplicatePrompts++;
    englishPrompts.add(prompt);
  }
}
assert.equal(english.units, 145);
assert.equal(english.questions, 1450);

const ranges = { bilangan: [1,4], aljabar: [5,9], geometri: [10,14], kombinatorika: [15,18] };
const directory = new URL('osnBank/', base);
const problems = new Set();
const bank = {};
const perModule = {};
const warmups = (await import(new URL('osnTopics.js', base))).default;
for (const row of warmups) problems.add(clean(row[1]));
for (const file of (await readdir(directory)).filter((name) => name.endsWith('.js'))) {
  const field = file.replace('.js','');
  const [min, max] = ranges[field];
  const rows = (await import(new URL(file, directory))).default;
  for (const [module, title, prompt, hint1, hint2, answer, worked] of rows) {
    assert.ok(Number.isInteger(module) && module >= min && module <= max, `Module: ${title}`);
    assert.ok([title,prompt,hint1,hint2,worked].every((entry) => typeof entry === 'string' && entry.trim()), `Missing field: ${title}`);
    assert.ok(Number.isFinite(answer), `Invalid answer: ${title}`);
    const normalized = clean(prompt);
    assert.ok(!problems.has(normalized), `Duplicate: ${title}`);
    problems.add(normalized);
    perModule[module] = (perModule[module] ?? 0) + 1;
  }
  bank[field] = rows.length;
}
console.log(JSON.stringify({ english, bank, perModule, newBank: Object.values(bank).reduce((a,b) => a+b,0) }, null, 2));
