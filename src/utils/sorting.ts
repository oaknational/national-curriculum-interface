export const KEY_STAGES = [
  "ks1",
  "ks2",
  "ks3",
  "ks4",
  "ks1&ks2",
  "ks2&ks3",
  "ks3&ks4",
] as const;

export const YEARS = [
  "year1",
  "year2",
  "year3",
  "year3&4",
  "year4",
  "year5",
  "year5&6",
  "year6",
] as const;

const SORT_ORDER = [
  "ks1",
  "year1",
  "year2",
  "ks2",
  "ks1&ks2",
  "year3",
  "year3&4",
  "year4",
  "year5",
  "year5&6",
  "year6",
  "ks2&ks3",
  "ks3",
  "ks4",
  "ks3&ks4",
];

const PRIMARY = [
  "ks1",
  "ks2",
  "ks1&ks2",
  "year1",
  "year2",
  "year3",
  "year3&4",
  "year4",
  "year5",
  "year5&6",
  "year6",
];

const SECONDARY = ["ks3", "ks4", "ks3&ks4"];

/**
 * Combined key stages spanning both phases, mapped to the key stages they are
 * taught in. Phonics is taught across KS2 and KS3 together: one section on the
 * strand page, but part of each key stage's own view.
 */
const CROSS_PHASE_KEY_STAGES = new Map<string, readonly string[]>([
  ["ks2&ks3", ["ks2", "ks3"]],
]);

export type ValidKeyStage = (typeof KEY_STAGES)[number];
export type ValidYearGroup = (typeof YEARS)[number];

export function splitByPhase(keys: string[]) {
  const primary = [];
  const crossPhase = [];
  const secondary = [];
  for (const key of keys) {
    if (PRIMARY.includes(key)) primary.push(key);
    if (CROSS_PHASE_KEY_STAGES.has(key)) crossPhase.push(key);
    if (SECONDARY.includes(key)) secondary.push(key);
  }
  return {
    primary,
    crossPhase,
    secondary,
  };
}

/** The key stages whose views hold content on `keyStage`. */
export function expandKeyStage(keyStage: string): string[] {
  return [...(CROSS_PHASE_KEY_STAGES.get(keyStage) ?? [keyStage])];
}

/** `keyStage` plus every cross-phase key stage taught within it. */
export function keyStagesIncluding(keyStage: string): string[] {
  const crossPhase = [...CROSS_PHASE_KEY_STAGES]
    .filter(([, members]) => members.includes(keyStage))
    .map(([combined]) => combined);
  return [keyStage, ...crossPhase];
}

export function sortMixed(input: string[]) {
  return input.toSorted((a, b) => {
    return SORT_ORDER.indexOf(a) - SORT_ORDER.indexOf(b);
  });
}

export function isValidKeyStage(k: string) {
  if (KEY_STAGES.includes(k as ValidKeyStage)) {
    return true;
  }
  return false;
}

export function isValidYear(k: string) {
  if (YEARS.includes(k as ValidYearGroup)) {
    return true;
  }
  return false;
}

export function sortKeyStages(keys: string[]) {
  for (const k of keys) {
    if (!isValidKeyStage(k)) {
      throw new Error(`Invalid key stage '${k}'`);
    }
  }
  return keys.toSorted();
}

export function sortYears(keys: string[]) {
  for (const k of keys) {
    if (!isValidYear(k)) {
      throw new Error(`Invalid year '${k}'`);
    }
  }
  return keys.toSorted((a, b) => {
    const na = YEARS.indexOf(a as ValidYearGroup);
    const nb = YEARS.indexOf(b as ValidYearGroup);
    return na - nb;
  });
}

export function sortKeyStagesAndYears(keys: string[]) {
  return [
    ...sortYears(keys.filter((k) => !k.startsWith("ks"))),
    ...sortKeyStages(keys.filter((k) => k.startsWith("ks"))),
  ];
}

export function sortItemsByReferenceOrder<T extends { _id: string }>(
  items: T[],
  refs?: { _ref: string }[],
) {
  if (!refs || refs.length === 0) {
    return items;
  }

  const refOrder = new Map<string, number>();
  refs.forEach((ref, index) => {
    if (!refOrder.has(ref._ref)) {
      refOrder.set(ref._ref, index);
    }
  });

  return items.toSorted((a, b) => {
    const aOrder = refOrder.get(a._id);
    const bOrder = refOrder.get(b._id);

    if (aOrder === undefined && bOrder === undefined) return 0;
    if (aOrder === undefined) return 1;
    if (bOrder === undefined) return -1;

    return aOrder - bOrder;
  });
}
