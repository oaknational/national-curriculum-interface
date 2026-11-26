import { describe, expect, test } from "vitest";

import {
  GROUP_BY_PHASE_SUBSUBJECTS,
  PHASES,
  isGroupedByPhase,
  phaseFromKeystage,
  phaseFromSlug,
  phasesFromContentDescriptors,
} from "./phase";

import { fixtureContentDescriptor } from "@/fixtures/builders/contentDescriptor";

describe("phase", () => {
  test("RSHE slug is registered for phase grouping", () => {
    expect(GROUP_BY_PHASE_SUBSUBJECTS).toContain(
      "relationships,-sex-and-health-education",
    );
  });

  test("isGroupedByPhase is true only for registered slugs", () => {
    expect(isGroupedByPhase("relationships,-sex-and-health-education")).toBe(
      true,
    );
    expect(isGroupedByPhase("computing")).toBe(false);
  });

  test("PHASES maps Primary/Secondary to combined key stages in order", () => {
    expect(PHASES.map((p) => [p.slug, p.label, p.keystage])).toEqual([
      ["primary", "Primary", "ks1&ks2"],
      ["secondary", "Secondary", "ks3&ks4"],
    ]);
  });

  test("phaseFromSlug resolves known slugs and undefined otherwise", () => {
    expect(phaseFromSlug("primary")?.keystage).toBe("ks1&ks2");
    expect(phaseFromSlug("secondary")?.keystage).toBe("ks3&ks4");
    expect(phaseFromSlug("ks1")).toBeUndefined();
  });

  test("phaseFromKeystage resolves combined key stages and undefined otherwise", () => {
    expect(phaseFromKeystage("ks1&ks2")?.slug).toBe("primary");
    expect(phaseFromKeystage("ks3&ks4")?.slug).toBe("secondary");
    expect(phaseFromKeystage("ks1")).toBeUndefined();
    expect(phaseFromKeystage("year1")).toBeUndefined();
  });

  test("phasesFromContentDescriptors returns only phases that have content, in order", () => {
    const cds = [
      fixtureContentDescriptor(
        { slug: "cd-secondary", keystage: "ks3&ks4" },
        { subStrandSlug: "ss-1" },
      ),
      fixtureContentDescriptor(
        { slug: "cd-primary", keystage: "ks1&ks2" },
        { subStrandSlug: "ss-1" },
      ),
    ];
    expect(phasesFromContentDescriptors(cds).map((p) => p.slug)).toEqual([
      "primary",
      "secondary",
    ]);

    const primaryOnly = [
      fixtureContentDescriptor(
        { slug: "cd-primary", keystage: "ks1&ks2" },
        { subStrandSlug: "ss-1" },
      ),
    ];
    expect(
      phasesFromContentDescriptors(primaryOnly).map((p) => p.slug),
    ).toEqual(["primary"]);
  });

  test("phasesFromContentDescriptors ignores descriptors that also have a year group", () => {
    const cds = [
      fixtureContentDescriptor(
        { slug: "cd-with-year", keystage: "ks1&ks2", yeargroup: "year1" },
        { subStrandSlug: "ss-1" },
      ),
    ];
    expect(phasesFromContentDescriptors(cds)).toEqual([]);
  });
});
