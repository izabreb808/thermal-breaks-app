import { describe, expect, test } from 'vitest';
import { findThermalBreaks } from '../utils';
import { INPUT_DATA } from '../data/inputData';
import type { Segment } from '../types/rail';

describe('findThermalBreaks', () => {
  test('returns correct thermal breaks', () => {
    expect(findThermalBreaks(INPUT_DATA)).toEqual([
      { x: 335, y: 54.08 },
      { x: 671, y: 54.08 },
      { x: 335, y: 80.87 },
      { x: 671, y: 80.87 },
    ]);
  });

  test('returns empty array for empty input', () => {
    expect(findThermalBreaks([])).toEqual([]);
  });

  test('ignores other elements', () => {
    const input = [
      {
        x: 100,
        y: 10,
        type: 'other',
      },
    ] as Segment[];

    expect(findThermalBreaks(input)).toEqual([]);
  });

  test('does not create break when length equals 500', () => {
    const input: Segment[] = [
      {
        x1: 0,
        x2: 250,
        y: 10,
        type: 'rail',
      },
      {
        x1: 250,
        x2: 500,
        y: 10,
        type: 'rail',
      },
    ];

    expect(findThermalBreaks(input)).toEqual([]);
  });

  test('creates thermal break when continuous length exceeds 500', () => {
    const input: Segment[] = [
      {
        x1: 0,
        x2: 200,
        y: 10,
        type: 'rail',
      },
      {
        x1: 200,
        x2: 400,
        y: 10,
        type: 'rail',
      },
      {
        x1: 400,
        x2: 600,
        y: 10,
        type: 'rail',
      },
    ];

    expect(findThermalBreaks(input)).toEqual([
      {
        x: 400,
        y: 10,
      },
    ]);
  });

  test('resets accumulated length for discontinuous segments', () => {
    const input: Segment[] = [
      {
        x1: 0,
        x2: 300,
        y: 10,
        type: 'rail',
      },
      {
        x1: 300,
        x2: 450,
        y: 10,
        type: 'rail',
      },
      {
        x1: 600,
        x2: 900,
        y: 10,
        type: 'rail',
      },
    ];

    expect(findThermalBreaks(input)).toEqual([]);
  });

  test('treats nearly continuous segments within EPSILON as continuous', () => {
    const input: Segment[] = [
      { x1: 0, x2: 250, y: 10, type: 'rail' },
      { x1: 250 + 5e-7, x2: 500, y: 10, type: 'rail' },
      { x1: 500, x2: 700, y: 10, type: 'rail' },
    ];

    expect(findThermalBreaks(input)).toEqual([
      { x: 500, y: 10 },
    ]);
  });

  test('does not create break for single oversized segment', () => {
    const input: Segment[] = [
      { x1: 0, x2: 600, y: 10, type: 'rail' },
    ];

    expect(findThermalBreaks(input)).toEqual([]);
  });

  test('overlapping segments are treated as discontinuous and reset accumulation', () => {
    const input: Segment[] = [
      { x1: 0, x2: 300, y: 10, type: 'rail' },
      { x1: 250, x2: 400, y: 10, type: 'rail' },
      { x1: 400, x2: 800, y: 10, type: 'rail' },
    ];

    expect(findThermalBreaks(input)).toEqual([
      { x: 400, y: 10 },
    ]);
  });
});
