const DB_NAME = 'grammarquest-osn-scratchpad';
const STORE_NAME = 'drawings';
let database;

function openDatabase() {
  database ??= new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE_NAME);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  return database;
}

async function storageRequest(mode, operation) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, mode);
    const request = operation(transaction.objectStore(STORE_NAME));
    transaction.oncomplete = () => resolve(request.result);
    transaction.onabort = () => reject(transaction.error);
    transaction.onerror = () => reject(transaction.error);
  });
}

export async function loadDrawing(key) {
  const saved = (await storageRequest('readonly', (store) => store.get(key))) ?? [];
  // Recover only a pending transaction from this tab, never replace an unrelated revision.
  const journalKey = 'ink-pending:' + key;
  let journal;
  try { journal = JSON.parse(sessionStorage.getItem(journalKey)); } catch { return saved; }
  if (!journal || !Array.isArray(journal.next)) return saved;
  if (JSON.stringify(saved) === JSON.stringify(journal.next)) {
    sessionStorage.removeItem(journalKey);
    return saved;
  }
  if (journal.prior.some(previous => JSON.stringify(saved) === JSON.stringify(previous))) {
    await saveDrawing(key, journal.next, saved);
    return journal.next;
  }
  sessionStorage.removeItem(journalKey);
  return saved;
}

export function saveDrawing(key, strokes, expected) {
  const journalKey = 'ink-pending:' + key;
  let token;
  try {
    const last = JSON.parse(sessionStorage.getItem(journalKey));
    const prior = [...(last?.prior ?? []), expected].slice(-4);
    token = JSON.stringify({ prior, next: strokes });
    sessionStorage.setItem(journalKey, token);
  } catch { /* IndexedDB still works if session storage is full or unavailable. */ }
  return storageRequest('readwrite', (store) => {
    const current = store.get(key);
    current.onsuccess = () => {
      if (expected && JSON.stringify(current.result ?? []) !== JSON.stringify(expected)) {
        store.transaction.abort();
        return;
      }
      if (strokes.length) store.put(strokes, key);
      else store.delete(key);
    };
    return current;
  }).then(() => {
    try {
      if (token && sessionStorage.getItem(journalKey) === token) sessionStorage.removeItem(journalKey);
    } catch { /* Already committed. */ }
  });
}

export function curvePath(points) {
  const [first, ...rest] = points;
  if (!rest.length) return `M ${first.x} ${first.y} h 0.001`;
  const curve = rest.slice(0, -1).map((point, index) => {
    const next = rest[index + 1];
    return `Q ${point.x} ${point.y} ${(point.x + next.x) / 2} ${(point.y + next.y) / 2}`;
  });
  const last = rest.at(-1);
  return [`M ${first.x} ${first.y}`, ...curve, `L ${last.x} ${last.y}`].join(' ');
}

export function shapeBounds(points) {
  const first = points[0];
  const last = points.at(-1);
  return {
    x: Math.min(first.x, last.x), y: Math.min(first.y, last.y),
    width: Math.abs(first.x - last.x), height: Math.abs(first.y - last.y),
  };
}

function distanceToSegment(point, from, to) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const squaredLength = dx * dx + dy * dy;
  const ratio = squaredLength ? Math.max(0, Math.min(1, ((point.x - from.x) * dx + (point.y - from.y) * dy) / squaredLength)) : 0;
  return Math.hypot(from.x + dx * ratio - point.x, from.y + dy * ratio - point.y);
}

function outline(stroke) {
  if (stroke.tool !== 'rectangle' && stroke.tool !== 'ellipse') return stroke.points;
  const { x, y, width, height } = shapeBounds(stroke.points);
  if (stroke.tool === 'rectangle') {
    return [ { x, y }, { x: x + width, y }, { x: x + width, y: y + height }, { x, y: y + height }, { x, y } ];
  }
  return Array.from({ length: 33 }, (_, index) => {
    const angle = index * Math.PI / 16;
    return { x: x + width / 2 * (1 + Math.cos(angle)), y: y + height / 2 * (1 + Math.sin(angle)) };
  });
}

export function hitStroke(stroke, point, radius) {
  const points = outline(stroke);
  return points.some((from, index) => distanceToSegment(point, from, points[index + 1] ?? from) <= radius + stroke.width / 2);
}

function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function simplify(points, tolerance) {
  const first = points[0];
  const last = points.at(-1);
  let worst = tolerance;
  let split = 0;
  for (let index = 1; index < points.length - 1; index += 1) {
    const deviation = distanceToSegment(points[index], first, last);
    if (deviation > worst) {
      worst = deviation;
      split = index;
    }
  }
  if (!split) return [first, last];
  return [...simplify(points.slice(0, split + 1), tolerance).slice(0, -1), ...simplify(points.slice(split), tolerance)];
}

function cornerCosine(point, from, to) {
  return ((from.x - point.x) * (to.x - point.x) + (from.y - point.y) * (to.y - point.y)) /
    (distance(point, from) * distance(point, to));
}

export function snapStroke(stroke) {
  const { points } = stroke;
  if (stroke.tool !== 'pen' || points.length < 5) return stroke;
  const first = points[0];
  const last = points.at(-1);
  const chord = distance(first, last);
  if (chord >= 30 && points.every((point) => distanceToSegment(point, first, last) < Math.max(2, chord * 0.025))) {
    return { ...stroke, tool: 'line', points: [first, last], originalPoints: points };
  }

  const xValues = points.map(({ x }) => x);
  const yValues = points.map(({ y }) => y);
  const span = Math.hypot(Math.max(...xValues) - Math.min(...xValues), Math.max(...yValues) - Math.min(...yValues));
  if (span < 40 || chord > Math.max(7, span * 0.09)) return stroke;

  const vertices = simplify([...points.slice(0, -1), first], span * 0.045).slice(0, -1);
  const corners = vertices.filter((point, index) => cornerCosine(point, vertices.at(index - 1), vertices[(index + 1) % vertices.length]) > -0.96);
  const count = corners.length;
  if (count !== 3 && count !== 4) return stroke;
  const isRegular = corners.every((point, index) => {
    const next = corners[(index + 1) % count];
    const cosine = cornerCosine(point, corners.at(index - 1), next);
    return distance(point, next) > span * 0.23 && Math.abs(cosine) < (count === 4 ? 0.23 : 0.94);
  });
  return isRegular ? { ...stroke, tool: 'polygon', points: [...corners, corners[0]], originalPoints: points } : stroke;
}
