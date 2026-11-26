import { describe, expect, test } from "vitest";

import {
  expandKeyStage,
  keyStagesIncluding,
  sortItemsByReferenceOrder,
  sortKeyStages,
  sortKeyStagesAndYears,
  sortMixed,
  sortYears,
  splitByPhase,
} from "./sorting";

describe("sorting", () => {
  test("sortKeyStages valid", () => {
    const output = sortKeyStages(["ks4", "ks2", "ks3", "ks1"]);
    expect(output).toEqual(["ks1", "ks2", "ks3", "ks4"]);
  });

  test("sortKeyStages invalid", () => {
    expect(() => sortKeyStages(["ks8"])).toThrow(`Invalid key stage \'ks8\'`);
  });

  test("sortKeyStages accepts combined key stages", () => {
    expect(sortKeyStages(["ks3&ks4", "ks2&ks3", "ks1&ks2"])).toEqual([
      "ks1&ks2",
      "ks2&ks3",
      "ks3&ks4",
    ]);
  });

  test("sortMixed places ks2&ks3 between year6 and ks3", () => {
    expect(sortMixed(["ks3", "ks2&ks3", "year6", "ks2"])).toEqual([
      "ks2",
      "year6",
      "ks2&ks3",
      "ks3",
    ]);
  });

  test("sortYears valid", () => {
    const output = sortYears([
      "year2",
      "year1",
      "year3&4",
      "year4",
      "year5&6",
      "year3",
      "year5",
      "year6",
    ]);
    expect(output).toEqual([
      "year1",
      "year2",
      "year3",
      "year3&4",
      "year4",
      "year5",
      "year5&6",
      "year6",
    ]);
  });

  test("sortYears invalid", () => {
    expect(() => sortYears(["year20"])).toThrow(`Invalid year \'year20\'`);
  });

  test("sortKeyStagesAndYears", () => {
    const output = sortKeyStagesAndYears([
      "year2",
      "year1",
      "ks4",
      "ks3",
      "year3&4",
      "year4",
      "ks1",
      "year5&6",
      "year3",
      "year5",
      "year6",
      "ks2",
    ]);
    expect(output).toEqual([
      "year1",
      "year2",
      "year3",
      "year3&4",
      "year4",
      "year5",
      "year5&6",
      "year6",
      "ks1",
      "ks2",
      "ks3",
      "ks4",
    ]);
  });
});

describe("splitByPhase", () => {
  test("only primary", () => {
    const input = [
      "year1",
      "year2",
      "year3",
      "year3&4",
      "year4",
      "year5",
      "year5&6",
      "ks1",
      "ks2",
    ];
    expect(splitByPhase([...input])).toEqual({
      primary: input,
      crossPhase: [],
      secondary: [],
    });
  });

  test("only secondary", () => {
    const input = ["ks3", "ks4"];
    expect(splitByPhase([...input])).toEqual({
      primary: [],
      crossPhase: [],
      secondary: input,
    });
  });

  test("both", () => {
    const input = [
      "year1",
      "year2",
      "year3",
      "year3&4",
      "year4",
      "year5",
      "year5&6",
      "year6",
      "ks1",
      "ks2",
      "ks3",
      "ks4",
    ];
    expect(splitByPhase([...input])).toEqual({
      primary: [
        "year1",
        "year2",
        "year3",
        "year3&4",
        "year4",
        "year5",
        "year5&6",
        "year6",
        "ks1",
        "ks2",
      ],
      crossPhase: [],
      secondary: ["ks3", "ks4"],
    });
  });

  test("places combined key stages into their phase", () => {
    expect(splitByPhase(["ks3&ks4", "ks1&ks2"])).toEqual({
      primary: ["ks1&ks2"],
      crossPhase: [],
      secondary: ["ks3&ks4"],
    });
  });

  test("puts ks2&ks3 in its own bucket between the phases", () => {
    expect(splitByPhase(["ks2", "ks2&ks3", "ks3"])).toEqual({
      primary: ["ks2"],
      crossPhase: ["ks2&ks3"],
      secondary: ["ks3"],
    });
  });
});

describe("cross-phase key stages", () => {
  test("expandKeyStage spreads ks2&ks3 over the key stages it spans", () => {
    expect(expandKeyStage("ks2&ks3")).toEqual(["ks2", "ks3"]);
  });

  test("expandKeyStage leaves other key stages alone, phase combinations included", () => {
    expect(expandKeyStage("ks2")).toEqual(["ks2"]);
    expect(expandKeyStage("ks1&ks2")).toEqual(["ks1&ks2"]);
  });

  test("keyStagesIncluding adds the cross-phase key stages taught in a key stage", () => {
    expect(keyStagesIncluding("ks2")).toEqual(["ks2", "ks2&ks3"]);
    expect(keyStagesIncluding("ks3")).toEqual(["ks3", "ks2&ks3"]);
    expect(keyStagesIncluding("ks1")).toEqual(["ks1"]);
  });
});

describe("sortMixed", () => {
  test("sorts correctly", () => {
    const input = [
      "year2",
      "year1",
      "ks4",
      "year3&4",
      "year4",
      "year6",
      "ks1",
      "year5&6",
      "year3",
      "ks3",
      "year5",
      "ks2",
    ];
    expect(sortMixed(input)).toEqual([
      "ks1",
      "year1",
      "year2",
      "ks2",
      "year3",
      "year3&4",
      "year4",
      "year5",
      "year5&6",
      "year6",
      "ks3",
      "ks4",
    ]);
  });
});

describe("reference sorting", () => {
  const a = { _id: "a", name: "A", parentId: "parent-1" };
  const b = { _id: "b", name: "B", parentId: "parent-1" };
  const c = { _id: "c", name: "C", parentId: "parent-2" };
  const d = { _id: "d", name: "D", parentId: "unknown-parent" };

  test("sortItemsByReferenceOrder orders items by reference order", () => {
    expect(
      sortItemsByReferenceOrder(
        [c, a, b],
        [{ _ref: "b" }, { _ref: "c" }, { _ref: "a" }],
      ),
    ).toEqual([b, c, a]);
  });

  test("sortItemsByReferenceOrder appends unreferenced items in their existing order", () => {
    expect(
      sortItemsByReferenceOrder(
        [a, c, b, d],
        [{ _ref: "b" }, { _ref: "missing" }],
      ),
    ).toEqual([b, a, c, d]);
  });

  test("sortItemsByReferenceOrder keeps existing order when references are empty or undefined", () => {
    expect(sortItemsByReferenceOrder([c, a, b], [])).toEqual([c, a, b]);
    expect(sortItemsByReferenceOrder([c, a, b])).toEqual([c, a, b]);
  });

  test("sortItemsByReferenceOrder uses first occurrence when refs contain duplicates", () => {
    expect(
      sortItemsByReferenceOrder(
        [a, b, c],
        [{ _ref: "b" }, { _ref: "a" }, { _ref: "b" }],
      ),
    ).toEqual([b, a, c]);
  });
});
