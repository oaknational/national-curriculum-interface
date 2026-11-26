import { describe, expect, test } from "vitest";

import {
  aimsIntro,
  keyStageSlugToText,
  phaseSlugToText,
  resolveYearOrKsLabel,
  yearOrKeyStageLabel,
  yearOrKeyStageSlugToText,
  yearSlugToText,
} from "./format";

describe("yearSlugToText", () => {
  test("valid", () => {
    expect(yearSlugToText("year5&6")).toEqual("Year 5 & 6");
  });

  test("invalid", () => {
    expect(yearSlugToText("foo")).toEqual("foo");
  });
});

describe("keyStageSlugToText", () => {
  test("valid", () => {
    expect(keyStageSlugToText("ks1")).toEqual("Key stage 1");
  });
  test("invalid", () => {
    expect(keyStageSlugToText("foo")).toEqual("foo");
  });
});

describe("yearOrKeyStageSlugToText", () => {
  test("valid", () => {
    expect(yearOrKeyStageSlugToText("ks1")).toEqual("Key stage 1");
    expect(yearOrKeyStageSlugToText("year5&6")).toEqual("Year 5 & 6");
  });

  test("invalid", () => {
    expect(yearOrKeyStageSlugToText("foo")).toEqual("foo");
    expect(yearOrKeyStageSlugToText("foo")).toEqual("foo");
  });
});

describe("yearOrKeyStageLabel", () => {
  test("labels combined key stages by phase when grouping by phase", () => {
    expect(yearOrKeyStageLabel("ks1&ks2", { groupByPhase: true })).toEqual(
      "Primary",
    );
    expect(yearOrKeyStageLabel("ks3&ks4", { groupByPhase: true })).toEqual(
      "Secondary",
    );
  });

  test("leaves other key stages and year groups alone when grouping by phase", () => {
    expect(yearOrKeyStageLabel("ks1", { groupByPhase: true })).toEqual(
      "Key stage 1",
    );
    expect(yearOrKeyStageLabel("year5&6", { groupByPhase: true })).toEqual(
      "Year 5 & 6",
    );
    expect(yearOrKeyStageLabel("foo", { groupByPhase: true })).toEqual("foo");
  });

  test("falls back to key stage labels when not grouping by phase", () => {
    expect(yearOrKeyStageLabel("ks1&ks2")).toEqual("Key stage 1 & 2");
    expect(yearOrKeyStageLabel("ks3&ks4", { groupByPhase: false })).toEqual(
      "Key stage 3 & 4",
    );
  });
});

describe("resolveYearOrKsLabel", () => {
  const base = { keystage: "ks2" };

  test("prefers ksOrYearSlug when provided", () => {
    expect(
      resolveYearOrKsLabel("year3", { ...base, yeargroup: "year5" }),
    ).toEqual("Year 3");
  });

  test("falls back to yeargroup when ksOrYearSlug is undefined", () => {
    expect(
      resolveYearOrKsLabel(undefined, { ...base, yeargroup: "year5" }),
    ).toEqual("Year 5");
  });

  test("falls back to keystage when both ksOrYearSlug and yeargroup are absent", () => {
    expect(resolveYearOrKsLabel(undefined, base)).toEqual("Key stage 2");
  });

  test("labels key stage content opened from a year view by its key stage", () => {
    expect(resolveYearOrKsLabel("year4", base)).toEqual("Key stage 2");
  });

  test("keeps a key stage view's label for its key stage content", () => {
    expect(resolveYearOrKsLabel("ks3", { keystage: "ks3" })).toEqual(
      "Key stage 3",
    );
  });
});

describe("phaseSlugToText", () => {
  test("valid", () => {
    expect(phaseSlugToText("primary")).toEqual("Primary");
    expect(phaseSlugToText("secondary")).toEqual("Secondary");
  });
  test("invalid", () => {
    expect(phaseSlugToText("foo")).toEqual("foo");
  });
});

describe("yearOrKeyStageSlugToText — combined key stages and phases", () => {
  test("labels combined key stages", () => {
    expect(yearOrKeyStageSlugToText("ks1&ks2")).toBe("Key stage 1 & 2");
    expect(yearOrKeyStageSlugToText("ks2&ks3")).toBe("Key stages 2-3");
    expect(yearOrKeyStageSlugToText("ks3&ks4")).toBe("Key stage 3 & 4");
  });

  test("labels phase slugs", () => {
    expect(yearOrKeyStageSlugToText("primary")).toBe("Primary");
    expect(yearOrKeyStageSlugToText("secondary")).toBe("Secondary");
  });

  test("still labels individual key stages and years", () => {
    expect(yearOrKeyStageSlugToText("ks1")).toBe("Key stage 1");
    expect(yearOrKeyStageSlugToText("year3&4")).toBe("Year 3 & 4");
  });
});

describe("aimsIntro", () => {
  test("lowercases the subject name", () => {
    expect(aimsIntro("Art and design")).toBe(
      "The national curriculum for art and design aims to ensure that all pupils:",
    );
  });

  test("keeps English capitalised", () => {
    expect(aimsIntro("English")).toBe(
      "The national curriculum for English aims to ensure that all pupils:",
    );
  });
});
