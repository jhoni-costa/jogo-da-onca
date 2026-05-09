import assert from 'node:assert/strict';
import test from 'node:test';
import { checkWins, generateGrid, getSpinMultiplier, getWeightedSymbol } from './gameMath.js';

test('getWeightedSymbol returns the first symbol for the lowest roll', () => {
  assert.equal(getWeightedSymbol(() => 0), 'onca');
});

test('getWeightedSymbol returns the fallback weighted symbol for the highest roll', () => {
  assert.equal(getWeightedSymbol(() => 0.999999), 'vitoria_regia');
});

test('checkWins pays horizontal and wild-assisted lines', () => {
  const grid = [
    ['mico', 'mico', 'mico'],
    ['tatu', 'onca', 'tatu'],
    ['jacare', 'capivara', 'jacare']
  ];

  const result = checkWins(grid, 10, 2);

  assert.equal(result.totalWin, 2020);
  assert.deepEqual(
    result.winningLines.map((line) => line.lineIndex),
    [0, 1]
  );
  assert.equal(result.winningLines[0].amount, 2000);
});

test('checkWins pays diagonal lines', () => {
  const grid = [
    ['boto', 'tatu', 'jacare'],
    ['mico', 'boto', 'capivara'],
    ['arara', 'tucano', 'boto']
  ];

  const result = checkWins(grid, 10, 1);

  assert.equal(result.totalWin, 250);
  assert.deepEqual(
    result.winningLines.map((line) => line.lineIndex),
    [3]
  );
});

test('checkWins treats three wild symbols as the jackpot symbol', () => {
  const grid = [
    ['onca', 'onca', 'onca'],
    ['tatu', 'capivara', 'jacare'],
    ['mico', 'arara', 'boto']
  ];

  const result = checkWins(grid, 5, 1);

  assert.equal(result.totalWin, 2500);
  assert.equal(result.winningLines[0].symbol, 'onca');
});

test('getSpinMultiplier applies the multiplier thresholds', () => {
  assert.equal(getSpinMultiplier(0, () => 0), 10);
  assert.equal(getSpinMultiplier(0, () => 0.08), 5);
  assert.equal(getSpinMultiplier(0, () => 0.18), 2);
  assert.equal(getSpinMultiplier(0, () => 0.5), 1);
});

test('generateGrid returns a 3x3 grid', () => {
  const grid = generateGrid(() => 0.999999);

  assert.equal(grid.length, 3);
  assert.equal(grid.every((row) => row.length === 3), true);
});
