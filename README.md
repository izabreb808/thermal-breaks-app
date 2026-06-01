# Thermal Break Calculator

A React + TypeScript application that calculates thermal break positions for rail segments.

## Installation

```bash
npm install
```

## Run application

```bash
npm run dev
```

## Run tests

```bash
npm run test
```

## Run lint

```bash
npm run lint
```

## Run type check

```bash
npm run type-check
```
## Task description

Create a function that accepts the data provided below.
The data contains sample coordinates of objects, in this case 'rail'.
The goal is to identify continuous rail segments grouped by their 'y' coordinate.
Continuous rails are those where each segment starts exactly where the previous ends
(x1 == previous x2, with a tolerance of 10^-6 to account for floating-point
precision).
The service should detect where thermal breaks need to be placed.
Thermal breaks should be placed only at the end of a rail segment (at its x2
coordinate).
Specifically, a thermal break must be located at the x2 of the last rail segment
before the accumulated continuous length would exceed 500 inches [1 270 cm].
If the continuous length crosses 500 inches [1 270 cm] within a segment,
the break is assigned to the end of the previous segment.
The input also contains 'other' type points,
your solution should ignore 'other' points when calculating continuous segments.
Input format:
An array of objects with keys: x1, y, x2, and type ('rail' or 'other').
Output should be an array of coordinates { x: number, y: number } where thermal breaks
are required.
type Rail = { x1: number; x2: number; y: number; type: 'rail' };
type OtherRailElement = { x: number; y: number; type: 'other' };
type Segment = Rail | OtherRailElement;
const INPUT_DATA: Segment[] = [
{ x1: -1, x2: 136.13, y: 8.93, type: 'rail' },
{ x1: 136.13, x2: 273.25, y: 8.93, type: 'rail' },
{ x1: 339.25, x2: 507.25, y: 8.93, type: 'rail' },
{ x1: 507.25, x2: 581.8, y: 8.93, type: 'rail' },
{ x1: 581.8, x2: 749.8, y: 8.93, type: 'rail' },
{ x1: 815.8, x2: 918.85, y: 8.93, type: 'rail' },
{ x1: 918.85, x2: 1021.9, y: 8.93, type: 'rail' },
{ x1: -1, x2: 167, y: 54.08, type: 'rail' },
{ x1: 167, x2: 335, y: 54.08, type: 'rail' },
{ x1: 335, x2: 503, y: 54.08, type: 'rail' },
{ x1: 503, x2: 671, y: 54.08, type: 'rail' },
{ x1: 671, x2: 839, y: 54.08, type: 'rail' },
{ x1: 839, x2: 854.9, y: 54.08, type: 'rail' },
{ x1: 854.9, x2: 1022.9, y: 54.08, type: 'rail' },
{ x1: -1, x2: 167, y: 80.87, type: 'rail' },
{ x1: 167, x2: 335, y: 80.87, type: 'rail' },
{ x1: 335, x2: 503, y: 80.87, type: 'rail' },
{ x1: 503, x2: 671, y: 80.87, type: 'rail' },
{ x1: 671, x2: 839, y: 80.87, type: 'rail' },
{ x1: 839, x2: 854.9, y: 80.87, type: 'rail' },
{ x1: 854.9, x2: 1022.9, y: 80.87, type: 'rail' },
{ x: 136.13, y: 8.93, type: 'other' },
{ x: 507.25, y: 8.93, type: 'other' },
{ x: 581.8, y: 8.93, type: 'other' },
{ x: 918.85, y: 8.93, type: 'other' },
{ x: 167, y: 54.08, type: 'other' },
{ x: 335, y: 54.08, type: 'other' },
{ x: 503, y: 54.08, type: 'other' },
{ x: 671, y: 54.08, type: 'other' },
{ x: 839, y: 54.08, type: 'other' },
{ x: 854.9, y: 54.08, type: 'other' },
{ x: 167, y: 80.87, type: 'other' },
{ x: 335, y: 80.87, type: 'other' },
{ x: 503, y: 80.87, type: 'other' },
{ x: 671, y: 80.87, type: 'other' },
{ x: 839, y: 80.87, type: 'other' },
{ x: 854.9, y: 80.87, type: 'other' }
] as const;

## Approach

1. Filter rail segments
2. Group by y coordinate
3. Sort by x1
4. Detect continuous rail chains
5. Calculate thermal break positions

Assumptions:
- Only segments with `type: 'rail'` are considered when calculating continuous rail lengths.
- Rails are grouped by their `y` coordinate and processed independently.
- Two rail segments are considered continuous when `x1` of the current segment equals `x2` of the previous segment within a tolerance of `1e-6`.
- A thermal break is placed only when adding the next continuous rail segment would cause the accumulated length to exceed 500 inches.
- No thermal break is placed if the accumulated continuous length remains less than or equal to 500 inches.
- After placing a thermal break, length accumulation starts again from the segment that caused the threshold to be exceeded.