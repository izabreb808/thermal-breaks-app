import type { Rail, Segment, ThermalBreak } from '../types/rail';

const EPSILON = 1e-6;
const MAX_LENGTH = 500;

export const findThermalBreaks = (
  input: Segment[]
): ThermalBreak[] => {

  const rails = input
    .filter((item): item is Rail => item.type === 'rail')
    .filter(
      (r) =>
        Number.isFinite(r.x1) &&
        Number.isFinite(r.x2) &&
        Number.isFinite(r.y) &&
        r.x2 > r.x1
    );

  const groupedByY = new Map<number, Rail[]>();

  for (const rail of rails) {
    const group = groupedByY.get(rail.y) ?? [];
    group.push(rail);
    groupedByY.set(rail.y, group);
  }

  const thermalBreaks: ThermalBreak[] = [];

  for (const [, railsAtY] of groupedByY) {
    railsAtY.sort((a, b) => a.x1 - b.x1);

    let accumulatedLength = 0;
    let previousRail: Rail | null = null;

    for (const rail of railsAtY) {
      const railLength = rail.x2 - rail.x1;

      if (!previousRail) {
        accumulatedLength = railLength;
        previousRail = rail;
        continue;
      }

      const isContinuous =
        Math.abs(rail.x1 - previousRail.x2) < EPSILON;

      if (!isContinuous) {
        accumulatedLength = railLength;
        previousRail = rail;
        continue;
      }

      if (accumulatedLength + railLength > MAX_LENGTH) {
        thermalBreaks.push({
          x: previousRail.x2,
          y: previousRail.y,
        });

        accumulatedLength = railLength;
      } else {
        accumulatedLength += railLength;
      }

      previousRail = rail;
    }
  }

  return thermalBreaks;
};