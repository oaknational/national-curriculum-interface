import { describe, expect, test } from "vitest";

import { keyStageViewSlugs, strandViewSlugs } from "./static-params";
import {
  keyStageViewTabs,
  strandViewTabs,
  subjectTabs,
  subjectTabsLabel,
} from "./subject-tabs";

import { Category } from "@/config/constants";
import { store } from "@/fixtures/basic";
import { GROUP_BY_PHASE_SUBSUBJECTS, PHASE_SLUGS } from "@/utils/phase";

const phaseSubjectSlug = store.subsubject.find((subsubject) =>
  GROUP_BY_PHASE_SUBSUBJECTS.includes(subsubject.slug),
)?.slug;

describe("keyStageViewTabs", () => {
  test("labels each key stage and links to its prerendered view", async () => {
    const tabs = await keyStageViewTabs("mathematics");

    expect(tabs.length).toBeGreaterThan(0);
    expect(tabs).toContainEqual({
      slug: "ks3",
      label: "Key stage 3",
      href: "/subjects/mathematics/by-keystage/ks3",
      type: "key_stage",
    });
  });

  test("classifies production year slugs as year-group tabs", async () => {
    const tabs = await keyStageViewTabs("english");

    expect(tabs).toContainEqual({
      slug: "year3&4",
      label: "Year 3 & 4",
      href: "/subjects/english/by-keystage/year3&4",
      type: "year_group",
    });
  });

  test("shows the sciences' primary content by year, with no KS1 or KS2 tab", async () => {
    for (const science of ["biology", "chemistry", "physics"]) {
      const tabs = await keyStageViewTabs(science);

      expect(tabs.map((tab) => [tab.slug, tab.type])).toEqual([
        ["year1", "year_group"],
        ["year2", "year_group"],
        ["year3", "year_group"],
        ["year4", "year_group"],
        ["year5", "year_group"],
        ["year6", "year_group"],
        ["ks3", "key_stage"],
        ["ks4", "key_stage"],
      ]);
    }
  });

  test("uses phases for phase-grouped subjects", async () => {
    if (!phaseSubjectSlug) return;

    const tabs = await keyStageViewTabs(phaseSubjectSlug);

    expect(tabs.length).toBeGreaterThan(0);
    for (const tab of tabs) {
      expect(PHASE_SLUGS).toContain(tab.slug);
      expect(tab.href).toBe(
        `/subjects/${phaseSubjectSlug}/by-keystage/${tab.slug}`,
      );
    }
    expect(tabs.map((tab) => tab.label)).toContain("Primary");
  });

  test("gives cross-phase content no tab of its own", async () => {
    const slugs = (await keyStageViewTabs("languages")).map((tab) => tab.slug);

    expect(slugs).toEqual(["ks1", "ks2", "ks3", "ks4"]);
  });

  test("returns nothing for an unknown subject", async () => {
    expect(await keyStageViewTabs("not-a-subject")).toEqual([]);
  });
});

describe("strandViewTabs", () => {
  test("labels each strand with its name and links to its view", async () => {
    const tabs = await strandViewTabs("mathematics");

    expect(tabs.length).toBeGreaterThan(0);
    expect(tabs).toContainEqual({
      slug: "number",
      label: "Number",
      href: "/subjects/mathematics/by-strand/number",
      type: "strand",
    });
  });

  test("returns nothing for an unknown subject", async () => {
    expect(await strandViewTabs("not-a-subject")).toEqual([]);
  });
});

describe("subjectTabs", () => {
  test("puts overview first, then the category's views", async () => {
    const tabs = await subjectTabs("mathematics", Category.BY_KEY_STAGE);

    expect(tabs[0]).toEqual({
      slug: "overview",
      label: "Overview",
      href: "/subjects/mathematics/by-keystage/overview",
      type: "overview",
    });
    expect(tabs.slice(1)).toEqual(await keyStageViewTabs("mathematics"));
  });

  test("builds strand tabs for the by-strand category", async () => {
    const tabs = await subjectTabs("mathematics", Category.BY_STRAND);

    expect(tabs[0]?.href).toBe("/subjects/mathematics/by-strand/overview");
    expect(tabs.slice(1)).toEqual(await strandViewTabs("mathematics"));
  });

  test("renders no bar at all when a subject has no views", async () => {
    expect(await subjectTabs("not-a-subject", Category.BY_KEY_STAGE)).toEqual(
      [],
    );
    expect(await subjectTabs("not-a-subject", Category.BY_STRAND)).toEqual([]);
  });
});

describe("subjectTabsLabel", () => {
  test("names what the tabs navigate between", () => {
    expect(subjectTabsLabel("mathematics", Category.BY_KEY_STAGE)).toBe(
      "Key stages and year groups",
    );
    expect(subjectTabsLabel("mathematics", Category.BY_STRAND)).toBe("Strands");
  });

  test("says phases for phase-grouped subjects", () => {
    if (!phaseSubjectSlug) return;

    expect(subjectTabsLabel(phaseSubjectSlug, Category.BY_KEY_STAGE)).toBe(
      "Phases",
    );
  });
});

describe("tabs and prerendered params share one source", () => {
  test("every view tab is a slug generateStaticParams prerenders", async () => {
    for (const { slug: subjectSlug } of store.subsubject) {
      expect(
        (await keyStageViewTabs(subjectSlug)).map((tab) => tab.slug),
      ).toEqual(await keyStageViewSlugs(subjectSlug));
      expect(
        (await strandViewTabs(subjectSlug)).map((tab) => tab.slug),
      ).toEqual(await strandViewSlugs(subjectSlug));
    }
  });

  test("hrefs are already decoded, matching what the pages receive", async () => {
    const tabs = [
      ...(await subjectTabs("mathematics", Category.BY_KEY_STAGE)),
      ...(await subjectTabs("mathematics", Category.BY_STRAND)),
    ];

    for (const tab of tabs) {
      expect(tab.href).not.toContain("%");
    }
  });
});
