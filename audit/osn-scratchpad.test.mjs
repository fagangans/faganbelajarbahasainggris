import assert from 'node:assert/strict';
import test from 'node:test';
import { curvePath, hitStroke, shapeBounds, snapStroke } from '../src/utils/osnScratchpad.js';

function points(coordinates) {
  return coordinates.map(([x, y]) => ({ x, y }));
}

const pen = { tool: 'pen', width: 4 };

test('freehand paths preserve a tap and smooth intermediate points', () => {
  assert.equal(curvePath(points([[0, 0]])), 'M 0 0 h 0.001');
  assert.equal(curvePath(points([[0, 0], [5, 9], [10, 0]])), 'M 0 0 Q 5 9 7.5 4.5 L 10 0');
});

test('shape extents work for reverse drags and erasing follows the outline', () => {
  const diagonal = points([[10, 10], [0, 0]]);
  assert.deepEqual(shapeBounds(diagonal), { x: 0, y: 0, width: 10, height: 10 });
  for (const tool of ['rectangle', 'ellipse']) {
    const stroke = { tool, points: diagonal, width: 2 };
    assert.ok(hitStroke(stroke, { x: 5, y: 0 }, 1));
    assert.ok(!hitStroke(stroke, { x: 5, y: 5 }, 1));
  }
});

test('snap preserves original points for lines, triangles, and rectangles', () => {
  const examples = [
    ['line', [[0, 0], [10, 0], [20, 1], [30, 0], [45, 0]]],
    ['polygon', [[0, 0], [40, 1], [80, 0], [70, 35], [63, 70], [32, 35], [1, 2]]],
    ['polygon', [[30, 0], [80, 0], [80, 28], [79, 55], [40, 56], [0, 55], [0, 30], [0, 0], [29, 1]]],
  ];
  for (const [tool, coordinates] of examples) {
    const stroke = { ...pen, points: points(coordinates) };
    const snapped = snapStroke(stroke);
    assert.equal(snapped.tool, tool);
    assert.deepEqual(snapped.originalPoints, stroke.points);
  }
});

test('snap leaves ambiguous curves and small scribbles alone', () => {
  const curve = { ...pen, points: points([[0, 0], [10, 10], [20, 20], [30, 21], [40, 20], [50, 12], [60, 0]]) };
  const short = { ...pen, points: points([[0, 0], [1, 0], [2, 0], [3, 0], [4, 0]]) };
  assert.equal(snapStroke(curve), curve);
  assert.equal(snapStroke(short), short);
});
