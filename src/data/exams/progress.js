const DAY = 86400000;
export const intervals = [1,3,7,14];
export const emptyProgress = () => ({ attempts:{}, revisions:{}, reviews:{}, completed:{}, cursor:{} });

export function progressKey(program, user) {
  return `garuda:exam:v1:${program}:${encodeURIComponent(user ?? 'guest')}`;
}

export function readProgress(storage, key) {
  try {
    const saved = JSON.parse(storage.getItem(key));
    return { ...emptyProgress(), ...saved };
  } catch {
    return emptyProgress();
  }
}

export function saveProgress(storage, key, progress) {
  try {
    storage.setItem(key, JSON.stringify(progress));
    return true;
  } catch {
    return false;
  }
}

export function getReview(review, now = Date.now()) {
  const due = review.started + intervals[review.step] * DAY;
  return { ...review, due, ready: !review.mastered && now >= due };
}

export function addAttempt(progress, attempt) {
  const key = `${attempt.session}:${attempt.item}`;
  if (progress.attempts[key]) return progress;
  const attempts = { ...progress.attempts, [key]:attempt };
  const reviews = { ...progress.reviews };
  if ((!attempt.correct || attempt.unsure) && attempt.kind !== 'open') {
    const previous = reviews[attempt.item];
    if (!previous || previous.mastered) {
      reviews[attempt.item] = { item:attempt.item, skill:attempt.skill, session:attempt.session,
        started:attempt.at, originalStarted:attempt.at, step:0, supported:0, version:1,
      };
    }
  }
  return { ...progress, attempts, reviews };
}

export function reviewAttempt(progress, sourceId, correct, reason, now = Date.now()) {
  const previous = progress.reviews[sourceId];
  if (!previous || !getReview(previous, now).ready) return progress;
  const supported = previous.supported + Number(correct && Boolean(reason?.trim()));
  const step = correct ? previous.step + 1 : 0;
  const mastered = supported >= 2;
  const review = { ...previous, started:correct && step < intervals.length ? previous.started : now,
    step:step < intervals.length ? step : 0, supported:correct ? supported : 0, mastered,
    version:previous.version+1,
    history:[...(previous.history ?? []), { correct, reason, at:now }],
  };
  return { ...progress, reviews:{ ...progress.reviews, [sourceId]:review } };
}

export function mastery(progress, skill) {
  const groups = {};
  const seen = new Set();
  for (const attempt of Object.values(progress.attempts)) {
    if (seen.has(attempt.item) || attempt.kind !== 'timed' || attempt.skill !== skill) continue;
    seen.add(attempt.item);
    (groups[attempt.session] ??= []).push(attempt);
  }
  const testSets = Object.values(groups).filter((group) => group.length >= 5);
  return {
    sets:testSets.length,
    passed:testSets.filter((group) => group.slice(0,5).filter((entry) => entry.correct && !entry.unsure).length >= 4).length,
  };
}

export function answerCorrect(item, answers, value) {
  const normalize = (text) => text.trim().toLowerCase().replace(/\s+/g, ' ');
  const cleaned = normalize(value);
  if (typeof item.limit === 'number' && cleaned.split(' ').length > item.limit) return false;
  if (item.limit === 'word-number' && !/^(?:[a-z]+(?:[-'][a-z]+)?|\d+(?::\d+)?)(?: (?:[a-z]+|\d+))?$/.test(cleaned)) return false;
  return answers.some((answer) => cleaned === normalize(answer));
}
