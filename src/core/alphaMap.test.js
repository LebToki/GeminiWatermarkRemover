import { test } from 'node:test';
import assert from 'node:assert';
import { calculateAlphaMap } from './alphaMap.js';

test('calculateAlphaMap handles simple 1x1 image correctly', () => {
  const data = new Uint8ClampedArray([255, 0, 0, 255]); // Red pixel
  const bg = { width: 1, height: 1, data: data };
  const result = calculateAlphaMap(bg);

  assert.strictEqual(result.length, 1);
  assert.strictEqual(result[0], 1.0);
});

test('calculateAlphaMap selects max channel correctly', () => {
  const data = new Uint8ClampedArray([100, 150, 50, 255]); // G is max (150)
  const bg = { width: 1, height: 1, data: data };
  const result = calculateAlphaMap(bg);

  assert.ok(Math.abs(result[0] - 150/255) < 0.0001);
});

test('calculateAlphaMap handles black and white pixels', () => {
  const data = new Uint8ClampedArray([
    255, 255, 255, 255, // White
    0, 0, 0, 255        // Black
  ]);
  const bg = { width: 2, height: 1, data: data };
  const result = calculateAlphaMap(bg);

  assert.strictEqual(result.length, 2);
  assert.strictEqual(result[0], 1.0);
  assert.strictEqual(result[1], 0.0);
});

test('calculateAlphaMap handles larger images correctly', () => {
  const width = 10;
  const height = 10;
  const data = new Uint8ClampedArray(width * height * 4);
  for (let i = 0; i < data.length; i += 4) {
    data[i] = 255;   // R
    data[i+1] = 255; // G
    data[i+2] = 255; // B
    data[i+3] = 255; // A
  }
  const bg = { width, height, data };
  const result = calculateAlphaMap(bg);

  assert.strictEqual(result.length, width * height);
  for (let i = 0; i < result.length; i++) {
    assert.strictEqual(result[i], 1.0);
  }
});
