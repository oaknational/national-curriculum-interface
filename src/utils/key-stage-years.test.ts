import { describe, expect, test } from "vitest";

import {
  KEY_STAGE_YEARS,
  isInYearOrKeyStageView,
  spreadKeyStagesAcrossYears,
  spreadsKeyStageAcrossYears,
} from "./key-stage-years";

import { fixtureContentDescriptor } from "@/fixtures/builders/contentDescriptor";
import type { ContentDescriptor } from "@/schemas";

const cd = (
  slug: string,
  keystage: ContentDescriptor["keystage"],
  yeargroup?: ContentDescriptor["yeargroup"],
) =>
  fixtureContentDescriptor(
    { slug, keystage, ...(yeargroup ? { yeargroup } : {}) },
    { subStrandSlug: "ss-1" },
  );

describe("spreadsKeyStageAcrossYears", () => {
  test("is true for the three sciences only", () => {
    expect(spreadsKeyStageAcrossYears("biology")).toBe(true);
    expect(spreadsKeyStageAcrossYears("chemistry")).toBe(true);
    expect(spreadsKeyStageAcrossYears("physics")).toBe(true);
    expect(spreadsKeyStageAcrossYears("the-sciences")).toBe(false);
    expect(spreadsKeyStageAcrossYears("mathematics")).toBe(false);
    expect(spreadsKeyStageAcrossYears("english")).toBe(false);
  });
});

describe("KEY_STAGE_YEARS", () => {
  test("maps KS1 and KS2 to the years they span", () => {
    expect(KEY_STAGE_YEARS).toEqual({
      ks1: ["year1", "year2"],
      ks2: ["year3", "year4", "year5", "year6"],
    });
  });
});

describe("isInYearOrKeyStageView", () => {
  test("a year view keeps descriptors for that year", () => {
    expect(isInYearOrKeyStageView(cd("a", "ks1", "year1"), "year1")).toBe(true);
    expect(isInYearOrKeyStageView(cd("a", "ks1", "year1"), "year2")).toBe(
      false,
    );
  });

  test("a year view keeps key-stage-only descriptors for its key stage", () => {
    const ks1 = cd("taws-ks1", "ks1");
    const ks2 = cd("taws-ks2", "ks2");

    expect(isInYearOrKeyStageView(ks1, "year1")).toBe(true);
    expect(isInYearOrKeyStageView(ks1, "year2")).toBe(true);
    expect(isInYearOrKeyStageView(ks1, "year3")).toBe(false);
    for (const year of ["year3", "year4", "year5", "year6"]) {
      expect(isInYearOrKeyStageView(ks2, year)).toBe(true);
    }
    expect(isInYearOrKeyStageView(ks2, "year2")).toBe(false);
  });

  test("a KS1 or KS2 view keeps nothing: its content is under the years", () => {
    expect(isInYearOrKeyStageView(cd("a", "ks1"), "ks1")).toBe(false);
    expect(isInYearOrKeyStageView(cd("a", "ks1", "year1"), "ks1")).toBe(false);
    expect(isInYearOrKeyStageView(cd("a", "ks2"), "ks2")).toBe(false);
  });

  test("a secondary key stage view keeps its key-stage-only descriptors", () => {
    expect(isInYearOrKeyStageView(cd("a", "ks3"), "ks3")).toBe(true);
    expect(isInYearOrKeyStageView(cd("a", "ks4"), "ks3")).toBe(false);
  });

  test("the year group takes precedence over the key stage", () => {
    // A year-tagged descriptor never spreads to the key stage's other years.
    expect(isInYearOrKeyStageView(cd("a", "ks2", "year3"), "year4")).toBe(
      false,
    );
  });
});

describe("spreadKeyStagesAcrossYears", () => {
  test("replaces KS1 and KS2 with every year they span", () => {
    expect(
      spreadKeyStagesAcrossYears({
        years: ["year1", "year3", "year5"],
        keyStages: ["ks1", "ks2", "ks3", "ks4"],
      }),
    ).toEqual({
      years: ["year1", "year2", "year3", "year4", "year5", "year6"],
      keyStages: ["ks3", "ks4"],
    });
  });

  test("leaves views without key-stage-only primary content alone", () => {
    expect(
      spreadKeyStagesAcrossYears({
        years: ["year1", "year2"],
        keyStages: ["ks3"],
      }),
    ).toEqual({ years: ["year1", "year2"], keyStages: ["ks3"] });
  });
});
