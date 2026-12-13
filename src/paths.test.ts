import assert from 'node:assert/strict';
import { test } from 'node:test';
import { countPaths } from './paths.ts';

test('empty 8x8 grid matches the binomial count', () => {
  assert.equal(countPaths(8, new Set()), 3432);
});

test('empty 2x2 grid has two monotone paths', () => {
  assert.equal(countPaths(2, new Set()), 2);
});

test('a 1x1 grid has exactly one path', () => {
  assert.equal(countPaths(1, new Set()), 1);
});

test('blocking the destination leaves no path', () => {
  assert.equal(countPaths(8, new Set([63])), 0);
});

test('blocking the start leaves no path', () => {
  assert.equal(countPaths(4, new Set([0])), 0);
});

test('one wall across the middle column leaves no path', () => {
  // Every cell of column 1 blocked: cannot cross to the right half.
  const blocked = new Set([1, 5, 9, 13]);
  assert.equal(countPaths(4, blocked), 0);
});

test('a single interior obstacle removes the paths through it', () => {
  // 3x3 empty = 6; blocking the centre leaves the four edge-detour paths.
  assert.equal(countPaths(3, new Set([4])), 2);
});
