import { describe, expect, test } from "vitest";

import {
  byKeyStageStaticParams,
  byStrandStaticParams,
  glossaryStaticParams,
  keyStageViewSlugs,
  strandViewSlugs,
  subjectStaticParams,
  subjectSlugs,
} from "./static-params";

import { store } from "@/fixtures/basic";
import { GROUP_BY_PHASE_SUBSUBJECTS, PHASE_SLUGS } from "@/utils/phase";

describe("generateStaticParams sources", () => {
  test("covers every subsubject", async () => {
    const slugs = await subjectSlugs();

    expect(slugs).toHaveLength(store.subsubject.length);
    expect(await subjectStaticParams()).toHaveLength(store.subsubject.length);
    expect(await subjectStaticParams()).toContainEqual({
      subjectSlug: "mathematics",
    });
  });

  test("key-stage views come from the descriptors, decoded", async () => {
    const slugs = await keyStageViewSlugs("mathematics");

    expect(slugs.length).toBeGreaterThan(0);
    expect(slugs).toContain("ks3");
    // Pages run `decodeUrlComponents` over params; an encoded value never matches.
    for (const slug of slugs) {
      expect(slug).toEqual(decodeURIComponent(slug));
      expect(slug).not.toContain("%");
    }
  });

  test("phase-grouped subjects use phase slugs, not key stages", async () => {
    const phaseSubject = store.subsubject.find((subsubject) =>
      GROUP_BY_PHASE_SUBSUBJECTS.includes(subsubject.slug),
    );
    if (!phaseSubject) return;

    const slugs = await keyStageViewSlugs(phaseSubject.slug);

    expect(slugs.length).toBeGreaterThan(0);
    for (const slug of slugs) {
      expect(PHASE_SLUGS).toContain(slug);
    }
  });

  test("strand views only include strands that have descriptors", async () => {
    const slugs = await strandViewSlugs("mathematics");
    const mathsStrands = store.strand.filter(
      (strand) =>
        strand._subSubjectId ===
        store.subsubject.find((s) => s.slug === "mathematics")?._id,
    );

    expect(slugs.length).toBeGreaterThan(0);
    expect(slugs.length).toBeLessThanOrEqual(mathsStrands.length);
    for (const slug of slugs) {
      expect(mathsStrands.map((strand) => strand.slug)).toContain(slug);
    }
  });

  test("unknown subjects contribute no params rather than throwing", async () => {
    expect(await keyStageViewSlugs("not-a-subject")).toEqual([]);
    expect(await strandViewSlugs("not-a-subject")).toEqual([]);
  });

  test("by-keystage params are one segment per view, per subject", async () => {
    const params = await byKeyStageStaticParams();
    const expected = (
      await Promise.all(
        (await subjectSlugs()).map((slug) => keyStageViewSlugs(slug)),
      )
    ).flat().length;

    expect(params).toHaveLength(expected);
    for (const param of params) {
      expect(param.bySlugs).toHaveLength(1);
    }
    expect(params).toContainEqual({
      subjectSlug: "mathematics",
      bySlugs: ["ks3"],
    });
  });

  test("by-strand params are one segment per strand, per subject", async () => {
    const params = await byStrandStaticParams();
    const expected = (
      await Promise.all(
        (await subjectSlugs()).map((slug) => strandViewSlugs(slug)),
      )
    ).flat().length;

    expect(params).toHaveLength(expected);
    for (const param of params) {
      expect(param.bySlugs).toHaveLength(1);
    }
  });

  test("params never pair a subject with another subject's view", async () => {
    const byStrand = await byStrandStaticParams();

    for (const { subjectSlug, bySlugs } of byStrand) {
      expect(await strandViewSlugs(subjectSlug)).toContain(bySlugs[0]);
    }
  });

  test("only sub-subjects with a full glossary page get one", async () => {
    expect(await glossaryStaticParams()).toEqual([{ subjectSlug: "english" }]);
  });
});
