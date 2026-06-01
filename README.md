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

## Expected Result for Provided Input

```ts
[
  { x: 335, y: 54.08 },
  { x: 671, y: 54.08 },
  { x: 335, y: 80.87 },
  { x: 671, y: 80.87 }
]
```

## Approach

1. Filter rail segments
2. Group by y coordinate
3. Sort by x1
4. Detect continuous rail chains
5. Calculate thermal break positions

## Assumptions

- Only segments with `type: 'rail'` are considered when calculating continuous rail lengths.
- Rails are grouped by their `y` coordinate and processed independently.
- Two rail segments are considered continuous when `x1` of the current segment equals `x2` of the previous segment within a tolerance of `1e-6`.
- A thermal break is placed only when adding the next continuous rail segment would cause the accumulated length to exceed 500 inches.
- No thermal break is placed if the accumulated continuous length remains less than or equal to 500 inches.
- After placing a thermal break, length accumulation starts again from the segment that caused the threshold to be exceeded.