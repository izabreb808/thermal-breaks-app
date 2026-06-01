import { describe, expect, test } from 'vitest';
import { parseInputData } from '../utils/parseInputData';

type Segment = { x1: number; x2: number; y: number; type: 'rail' };

describe('parseInputData', () => {
  test('parses valid JSON input', () => {
    const input = '[{"x1":0,"x2":200,"y":10,"type":"rail"}]';

    expect(parseInputData<Segment[]>(input)).toEqual([
      { x1: 0, x2: 200, y: 10, type: 'rail' },
    ]);
  });

  test('parses JavaScript object literal with unquoted keys and single quotes', () => {
    const input = `[
      { x1: 0, x2: 200, y: 10, type: 'rail' },
      { x1: 200, x2: 400, y: 10, type: 'rail' }
    ]`;

    expect(parseInputData<Segment[]>(input)).toEqual([
      { x1: 0, x2: 200, y: 10, type: 'rail' },
      { x1: 200, x2: 400, y: 10, type: 'rail' },
    ]);
  });

  test('throws a friendly error for invalid input', () => {
    const input = 'not valid';

    expect(() => parseInputData<Segment[]>(input)).toThrow(
      'Invalid input. Paste an array of segment objects in JSON or JavaScript object literal format.'
    );
  });
});
