import { beforeEach, describe, expect, test, vi } from "vitest";

import {
  allContentByStrand,
  allContentByYearAndKeyStage,
  getChildrenReferencesFromParents,
  getCurriculumNavigationData,
  getStrandsWithDescriptors,
  getSubjectContent,
  getSubjectTree,
  getYearOrKeyStageNavigation,
  selectKeystageAndYears,
  selectStrandContent,
  selectYearOrKeyStageContent,
} from "./store-helpers";
import * as sortingModule from "./sorting";
import { isPhoneme } from "./phoneme";

import { getMany, getOne } from "@/backend";
import { scienceDeliveryMessage } from "@/components/molecules/ScienceDeliveryBanner/messages";
import { fixtureStrand } from "@/fixtures/builders/strand";
import { fixtureSubStrand } from "@/fixtures/builders/subStrand";
import { fixtureContentDescriptor } from "@/fixtures/builders/contentDescriptor";
import { store } from "@/fixtures/basic";

vi.mock("@/backend", async () => {
  const mock =
    await vi.importActual<typeof import("@/backend/mock")>("@/backend/mock");
  return { getOne: vi.fn(mock.getOne), getMany: vi.fn(mock.getMany) };
});

describe("allContentByStrand", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("uses sortItemsByReferenceOrder for ordering results", async () => {
    const sortItemsByReferenceOrderSpy = vi.spyOn(
      sortingModule,
      "sortItemsByReferenceOrder",
    );
    await allContentByStrand("english", "reading");

    const expectedCallLength = ["contentdescriptors", "subcontentdescriptors"]
      .length;
    expect(sortItemsByReferenceOrderSpy).toHaveBeenCalledTimes(
      expectedCallLength,
    );
  });

  test("returns strand, filtered substrands, and year-group content descriptors", async () => {
    const result = await allContentByStrand("english", "reading");
    expect(result).toBeDefined();
    expect(result!.strand.slug).toBe("reading");

    // Only substrands that have year1 content descriptors should be included
    const subStrandSlugs = result!.subStrands.map((s) => s.slug);
    expect(subStrandSlugs).toContain("word-reading");
    expect(subStrandSlugs).toContain("reading-comprehension");
    expect(result!.contentdescriptors.length).toBeGreaterThan(0);

    // Content descriptors should belong only to substrands within the "reading" strand
    const subStrandIds = new Set(result!.subStrands.map((s) => s._id));
    for (const cd of result!.contentdescriptors) {
      expect(subStrandIds.has(cd._subStrandId ?? "")).toBe(true);
    }
  });

  test("returns key stage content descriptors for a key stage filter", async () => {
    const result = await allContentByStrand("english", "reading");

    expect(result).toBeDefined();
    expect(result!.strand.slug).toBe("reading");
    expect(result!.contentdescriptors.length).toBeGreaterThan(0);
  });

  test("returns sub-content descriptors for eligible content descriptors", async () => {
    const result = await allContentByStrand("english", "reading");

    expect(result).toBeDefined();

    // word-reading is in subStrandsWithSubCDs, so year1 CDs should have sub-CDs
    const wordReadingCd = result!.contentdescriptors.find((cd) =>
      cd.slug.startsWith("word-reading."),
    );
    expect(wordReadingCd).toBeDefined();

    const subCDs = result!.subcontentdescriptors.filter(
      (scd) => scd._contentDescriptorId === wordReadingCd!._id,
    );
    expect(subCDs.length).toBeGreaterThan(0);
  });

  test("returns undefined for a non-existent strand", async () => {
    const result = await allContentByStrand("english", "non-existent-strand");
    expect(result).toBeUndefined();
  });

  test("returns undefined for a strand not on correct subject", async () => {
    const resultValid = await allContentByStrand("english", "reading");
    const resultInvalid = await allContentByStrand("computing", "reading");

    expect(resultValid).toBeDefined();
    expect(resultInvalid).toBeUndefined();
  });

  test("resolves the strand scoped to its sub-subject when another sub-subject shares the slug", async () => {
    // scopes req to sub-subject to prevent strands with the same slug from other sub-subjects being returned
    const englishReading = store.strand.find((s) => s.slug === "reading")!;

    vi.mocked(getOne).mockImplementation((async (
      modelSlug: string,
      slug: string,
    ) => {
      if (modelSlug === "strand" && slug === "reading") {
        return {
          ...englishReading,
          _id: "duplicate-reading-other-subsubject",
          _subSubjectId: "some-other-sub-subject-id",
        };
      }
      const mock =
        await vi.importActual<typeof import("@/backend/mock")>(
          "@/backend/mock",
        );
      return mock.getOne(modelSlug as never, slug);
    }) as never);

    const result = await allContentByStrand("english", "reading");

    expect(result).toBeDefined();
    expect(result!.strand.slug).toBe("reading");
    expect(result!.strand._subSubjectId).toBe(englishReading._subSubjectId);
  });
});

describe("allContentByYearAndKeyStage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("uses sortItemsByReferenceOrder for ordering results", async () => {
    const sortItemsByReferenceOrderSpy = vi.spyOn(
      sortingModule,
      "sortItemsByReferenceOrder",
    );
    await allContentByYearAndKeyStage("english", "ks3");

    const expectedCallLength = ["contentdescriptors", "subcontentdescriptors"]
      .length;
    expect(sortItemsByReferenceOrderSpy).toHaveBeenCalledTimes(
      expectedCallLength,
    );
  });

  test("returns key stage content descriptors for a key stage filter", async () => {
    const result = await allContentByYearAndKeyStage("english", "ks3");
    expect(result).toBeDefined();
    expect(result!.contentdescriptors).toHaveLength(8);
    expect(result!.subcontentdescriptors).toHaveLength(6);
  });

  test("returns sub-content descriptors for eligible content descriptors", async () => {
    const result = await allContentByYearAndKeyStage("english", "year1");
    expect(result).toBeDefined();
    expect(result!.contentdescriptors).toHaveLength(8);
    expect(result!.subcontentdescriptors).toHaveLength(6);
  });

  test("returns undefined for a non-existent strand", async () => {
    const result = await allContentByYearAndKeyStage("foo", "year1");
    expect(result).toBeUndefined();
  });

  test("gives a sub-strand its own statement per key stage rather than its whole-sub-strand one", async () => {
    const ks3 = await allContentByYearAndKeyStage("history", "ks3");
    const ks4 = await allContentByYearAndKeyStage("history", "ks4");
    const statementOf = (
      result: typeof ks3,
      slug: string,
    ): string | null | undefined =>
      result?.subStrands.find((subStrand) => subStrand.slug === slug)
        ?.statement;

    // "sources-and-evidence" carries "to" at KS3 and "about" at KS4 (basic.ts
    // cdConnectors), so its whole-sub-strand field ("Pupils should be taught
    // to/about...") must not leak into either single-key-stage view.
    expect(statementOf(ks3, "sources-and-evidence")).toBe(
      "Pupils should be taught to",
    );
    expect(statementOf(ks4, "sources-and-evidence")).toBe(
      "Pupils should be taught about",
    );
  });
});

describe("getStrandsWithDescriptors", () => {
  test("only returns strands with content descriptors", () => {
    const strands = [
      fixtureStrand({ slug: "strand-1" }, { subSubjectSlug: "unknown" }),
      fixtureStrand({ slug: "strand-2" }, { subSubjectSlug: "unknown" }),
      fixtureStrand({ slug: "strand-3" }, { subSubjectSlug: "unknown" }),
    ];
    const output = getStrandsWithDescriptors({
      strands,
      subStrands: [
        fixtureSubStrand(
          { slug: "substrand-1" },
          { strandSlug: strands[0]!.slug },
        ),
        fixtureSubStrand(
          { slug: "substrand-2" },
          { strandSlug: strands[1]!.slug },
        ),
      ],
      contentdescriptors: [
        fixtureContentDescriptor(
          { slug: "cd-1" },
          { subStrandSlug: "substrand-1" },
        ),
        fixtureContentDescriptor(
          { slug: "cd-2" },
          { subStrandSlug: "substrand-1" },
        ),
        fixtureContentDescriptor(
          { slug: "cd-3" },
          { subStrandSlug: "substrand-1" },
        ),
      ],
    });
    expect(output).toEqual([strands[0]]);
  });
});

describe("getChildrenReferencesFromParents", () => {
  test("flattens child references across parents, preserving order", () => {
    const parents = [
      fixtureContentDescriptor(
        {
          slug: "cd-1",
          subcontentdescriptors: [{ _ref: "scd-1" }, { _ref: "scd-2" }],
        },
        { subStrandSlug: "ss-1" },
      ),
      fixtureContentDescriptor(
        { slug: "cd-2", subcontentdescriptors: [{ _ref: "scd-3" }] },
        { subStrandSlug: "ss-1" },
      ),
    ];

    expect(
      getChildrenReferencesFromParents(parents, "subcontentdescriptors"),
    ).toEqual([{ _ref: "scd-1" }, { _ref: "scd-2" }, { _ref: "scd-3" }]);
  });

  test("contributes nothing for a parent with no child references", () => {
    const parents = [
      fixtureContentDescriptor({ slug: "cd-1" }, { subStrandSlug: "ss-1" }),
    ];

    expect(
      getChildrenReferencesFromParents(parents, "subcontentdescriptors"),
    ).toEqual([]);
  });
});

describe("selectKeystageAndYears", () => {
  test("returns key stages (and no years) for a subject without year-grouped content", async () => {
    // Computing's content descriptors are defined per key stage, with no year group.
    const result = selectKeystageAndYears(
      (await getSubjectContent("computing"))!,
    );

    expect(result.years).toEqual([]);
    expect(result.keyStages).toEqual(["ks1", "ks2", "ks3", "ks4"]);
  });

  test("returns years for year-grouped key stages and key stages otherwise", async () => {
    // English splits KS1/KS2 into year groups, while KS3/KS4 stay stage-level.
    const result = selectKeystageAndYears(
      (await getSubjectContent("english"))!,
    );

    expect(result.years).toEqual(["year1", "year2", "year3&4", "year5&6"]);
    // Key stages only include those without an associated year group.
    expect(result.keyStages).toEqual(["ks3", "ks4"]);
  });

  test("spreads a science's key-stage-only primary content across every year", async () => {
    // Thinking and working scientifically is authored for KS1-KS4 with no year.
    for (const science of ["biology", "chemistry", "physics"]) {
      const result = selectKeystageAndYears(
        (await getSubjectContent(science))!,
      );

      expect(result.years).toEqual([
        "year1",
        "year2",
        "year3",
        "year4",
        "year5",
        "year6",
      ]);
      expect(result.keyStages).toEqual(["ks3", "ks4"]);
    }
  });
});

describe("sciences' key stage content on the year views", () => {
  const TAWS = "thinking-and-working-scientifically";
  const SHARED_TAWS_SUB_STRANDS = [
    "scientific-attitudes-languages-and-ways-of-thinking-and-reasoning",
    "experimental-skills-and-strategies",
    "numerical-skills-and-techniques",
  ];

  const subStrandSlugsIn = (
    result: Awaited<ReturnType<typeof allContentByYearAndKeyStage>>,
    strandSlug: string,
  ) => {
    const strand = result?.strands.find((s) => s.slug === strandSlug);
    return (result?.subStrands ?? [])
      .filter((subStrand) => subStrand._strandId === strand?._id)
      .map((subStrand) => subStrand.slug);
  };

  test("each KS1 year shows the strand with its KS1 descriptors", async () => {
    for (const year of ["year1", "year2"]) {
      const result = await allContentByYearAndKeyStage("biology", year);

      expect(subStrandSlugsIn(result, TAWS)).toEqual([
        ...SHARED_TAWS_SUB_STRANDS,
        "exploring-and-explaining-the-biological-world",
      ]);
      const tawsDescriptors = result!.contentdescriptors.filter(
        (cd) => !cd.yeargroup,
      );
      expect(tawsDescriptors.length).toBeGreaterThan(0);
      for (const cd of tawsDescriptors) {
        expect(cd.keystage).toBe("ks1");
      }
    }
  });

  test("each KS2 year shows the strand with its KS2 descriptors", async () => {
    for (const year of ["year3", "year4", "year5", "year6"]) {
      const result = await allContentByYearAndKeyStage("chemistry", year);

      expect(subStrandSlugsIn(result, TAWS)).toEqual([
        ...SHARED_TAWS_SUB_STRANDS,
        "thinking-and-working-scientifically-in-chemistry",
      ]);
      for (const cd of result!.contentdescriptors.filter(
        (cd) => !cd.yeargroup,
      )) {
        expect(cd.keystage).toBe("ks2");
      }
    }
  });

  test("a year view keeps only its own year's year-grouped descriptors", async () => {
    const result = await allContentByYearAndKeyStage("physics", "year1");
    const yearGroups = new Set(
      result!.contentdescriptors.flatMap((cd) =>
        cd.yeargroup ? [cd.yeargroup] : [],
      ),
    );

    expect([...yearGroups]).toEqual(["year1"]);
  });

  test("there is no KS1 or KS2 view", async () => {
    expect(await allContentByYearAndKeyStage("biology", "ks1")).toBeUndefined();
    expect(await allContentByYearAndKeyStage("biology", "ks2")).toBeUndefined();
  });

  test("the secondary key stage views are unchanged", async () => {
    const result = await allContentByYearAndKeyStage("biology", "ks3");

    expect(subStrandSlugsIn(result, TAWS)).toEqual([
      ...SHARED_TAWS_SUB_STRANDS,
      "exploring-and-explaining-the-biological-world",
    ]);
    for (const cd of result!.contentdescriptors) {
      expect(cd.keystage).toBe("ks3");
    }
  });

  test("shared sub-strands have the same banner copy on year and key stage views", async () => {
    const sharedBanner =
      "This content can be taught through any of the sciences (biology, chemistry or physics) in any year group within this key stage.";

    for (const view of ["year2", "year4", "ks3"]) {
      const result = await allContentByYearAndKeyStage("biology", view);
      const subStrand = result?.subStrands.find(
        (s) => s.slug === "experimental-skills-and-strategies",
      );

      expect(subStrand, view).toBeDefined();
      expect(
        scienceDeliveryMessage(
          subStrand?.deliverySubjectSlugs,
          subStrand?.strandDeliverySubjectSlugs,
        ),
        view,
      ).toBe(sharedBanner);
    }
  });

  test("the strand view is unchanged", async () => {
    const result = await allContentByStrand("biology", TAWS);

    expect(result?.contentdescriptors.map((cd) => cd.keystage)).toContain(
      "ks1",
    );
  });

  test("the side nav lists the strand under each year", async () => {
    const navigation = await getYearOrKeyStageNavigation("chemistry", "year5");

    expect(navigation?.strandsWithDescriptors.map((s) => s.slug)).toContain(
      TAWS,
    );
    expect(
      navigation?.contentdescriptors.some(
        (cd) => cd.keystage === "ks2" && !cd.yeargroup,
      ),
    ).toBe(true);
    expect(
      navigation?.contentdescriptors.every(
        (cd) => !cd.yeargroup || cd.yeargroup === "year5",
      ),
    ).toBe(true);
  });

  test("other subjects' key stage views are unchanged", async () => {
    const result = await allContentByYearAndKeyStage("computing", "ks1");

    expect(result?.contentdescriptors.length).toBeGreaterThan(0);
  });
});

describe("getSubjectTree", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("returns null for an unknown subsubject", async () => {
    expect(await getSubjectTree("does-not-exist")).toBeNull();
  });

  test("slices strands and years/key stages without further queries", async () => {
    const tree = (await getSubjectTree("english"))!;
    vi.mocked(getMany).mockClear();
    vi.mocked(getOne).mockClear();

    for (const strand of tree.strands) {
      selectStrandContent(tree, strand.slug);
    }
    for (const slug of ["year1", "year2", "ks3", "ks4"]) {
      selectYearOrKeyStageContent(tree, slug);
    }

    expect(getMany).not.toHaveBeenCalled();
    expect(getOne).not.toHaveBeenCalled();
  });

  test("selectors match the cached per-slug helpers", async () => {
    const tree = (await getSubjectTree("english"))!;

    expect(selectStrandContent(tree, "reading")).toEqual(
      await allContentByStrand("english", "reading"),
    );
    expect(selectYearOrKeyStageContent(tree, "ks3")).toEqual(
      await allContentByYearAndKeyStage("english", "ks3"),
    );
  });
});

describe("getSubjectContent glossary", () => {
  test("returns the sub-subject's glossary terms, A–Z", async () => {
    const content = (await getSubjectContent("english"))!;
    const english = store.subsubject.find((s) => s.slug === "english")!;

    expect(content.glossary.length).toBeGreaterThan(0);
    expect(content.glossary.every((t) => t.subjectId === english._id)).toBe(
      true,
    );
    const names = content.glossary.map((t) => t.name);
    expect(names).toEqual(names.toSorted((a, b) => a.localeCompare(b)));
  });

  test("returns no terms for a sub-subject without a glossary", async () => {
    expect((await getSubjectContent("history"))!.glossary).toEqual([]);
  });

  test("is carried through to the subject tree", async () => {
    const tree = (await getSubjectTree("english"))!;
    expect(tree.glossary).toEqual(
      (await getSubjectContent("english"))!.glossary,
    );
  });
});

describe("getCurriculumNavigationData", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("loads the shared subject and subsubject collections for global navigation", async () => {
    await expect(getCurriculumNavigationData()).resolves.toEqual({
      subjects: store.subject,
      subsubjects: store.subsubject,
    });

    expect(getMany).toHaveBeenCalledWith("subject");
    expect(getMany).toHaveBeenCalledWith("subsubject");
  });
});

describe("shared strands and sub-strand delivery", () => {
  const TAWS = "thinking-and-working-scientifically";
  const SCIENCES = ["chemistry", "biology", "physics"];

  test("a shared strand is served on every sub-subject delivering it", async () => {
    for (const science of SCIENCES) {
      const result = await allContentByStrand(science, TAWS);
      expect(result?.strand.slug).toBe(TAWS);
    }
  });

  test("a shared strand is not served on a sub-subject outside its delivery", async () => {
    expect(await allContentByStrand("mathematics", TAWS)).toBeUndefined();
  });

  test("allContentByStrand keeps unscoped sub-strands and only this science's scoped one", async () => {
    const result = await allContentByStrand("biology", TAWS);
    const slugs = result?.subStrands.map((s) => s.slug);

    expect(slugs).toEqual([
      "scientific-attitudes-languages-and-ways-of-thinking-and-reasoning",
      "experimental-skills-and-strategies",
      "numerical-skills-and-techniques",
      "exploring-and-explaining-the-biological-world",
    ]);
    expect(slugs).not.toContain(
      "thinking-and-working-scientifically-in-chemistry",
    );
    expect(slugs).not.toContain(
      "thinking-and-working-scientifically-in-physics",
    );
  });

  test("resolves the sub-strand's and its strand's delivery ids to slugs", async () => {
    const result = await allContentByStrand("biology", TAWS);
    const bySlug = new Map(result?.subStrands.map((s) => [s.slug, s]));

    const shared = bySlug.get("experimental-skills-and-strategies");
    expect(shared?.deliverySubjectSlugs).toEqual(SCIENCES);
    expect(shared?.strandDeliverySubjectSlugs).toEqual(SCIENCES);

    const scoped = bySlug.get("exploring-and-explaining-the-biological-world");
    expect(scoped?.deliverySubjectSlugs).toEqual(["biology"]);
    expect(scoped?.strandDeliverySubjectSlugs).toEqual(SCIENCES);
  });

  test("allContentByYearAndKeyStage applies the same delivery filter", async () => {
    const result = await allContentByYearAndKeyStage("physics", "ks3");
    const slugs = result?.subStrands.map((s) => s.slug) ?? [];

    expect(slugs).toContain("thinking-and-working-scientifically-in-physics");
    expect(slugs).not.toContain(
      "exploring-and-explaining-the-biological-world",
    );
    expect(slugs).not.toContain(
      "thinking-and-working-scientifically-in-chemistry",
    );
    for (const subStrand of result?.subStrands ?? []) {
      expect(subStrand.deliverySubjectSlugs).toContain("physics");
    }
  });

  test("a single-discipline strand's sub-strands are delivered by that discipline alone", async () => {
    const result = await allContentByStrand("art-and-design", "making");

    expect(result?.subStrands.length).toBeGreaterThan(0);
    for (const subStrand of result?.subStrands ?? []) {
      expect(subStrand.deliverySubjectSlugs).toEqual(["art-and-design"]);
      expect(subStrand.strandDeliverySubjectSlugs).toEqual(["art-and-design"]);
    }
  });

  test("drops delivery ids that do not resolve to a sub-subject", async () => {
    vi.mocked(getMany).mockImplementation(async (modelSlug, queryParams) => {
      const mock =
        await vi.importActual<typeof import("@/backend/mock")>(
          "@/backend/mock",
        );
      const result = await mock.getMany(modelSlug, queryParams);
      if (modelSlug !== "substrand") return result;
      return (result as typeof store.substrand).map((subStrand) => ({
        ...subStrand,
        deliverySubjectIds: [
          ...(subStrand.deliverySubjectIds ?? []),
          "not-a-real-sub-subject-id",
        ],
      }));
    });

    const result = await allContentByStrand("art-and-design", "making");

    expect(result?.subStrands.length).toBeGreaterThan(0);
    for (const subStrand of result?.subStrands ?? []) {
      expect(subStrand.deliverySubjectSlugs).toEqual(["art-and-design"]);
    }
  });
});

describe("cross-phase phonemes", () => {
  const phonemeIds = store.contentdescriptor
    .filter(isPhoneme)
    .map((cd) => cd._id)
    .sort();
  const phonemeIdsIn = (descriptors: { _id: string; type: string }[]) =>
    descriptors
      .filter(isPhoneme)
      .map((cd) => cd._id)
      .sort();

  test("puts every phoneme in both the KS2 and the KS3 view", async () => {
    const ks2 = await allContentByYearAndKeyStage("languages", "ks2");
    const ks3 = await allContentByYearAndKeyStage("languages", "ks3");

    expect(phonemeIdsIn(ks2!.contentdescriptors)).toEqual(phonemeIds);
    expect(phonemeIdsIn(ks3!.contentdescriptors)).toEqual(phonemeIds);
    expect(ks2!.strands.map((strand) => strand.slug)).toContain("phonics");
  });

  test("keeps phonemes out of the KS1 and KS4 views", async () => {
    const ks1 = await allContentByYearAndKeyStage("languages", "ks1");
    const ks4 = await allContentByYearAndKeyStage("languages", "ks4");

    expect(phonemeIdsIn(ks1!.contentdescriptors)).toEqual([]);
    expect(phonemeIdsIn(ks4!.contentdescriptors)).toEqual([]);
  });

  test("lists the phonics strand in the KS3 side nav", async () => {
    const navigation = await getYearOrKeyStageNavigation("languages", "ks3");

    expect(
      navigation!.strandsWithDescriptors.map((strand) => strand.slug),
    ).toContain("phonics");
  });

  test("keeps each phoneme once in the strand view, on the combined key stage", async () => {
    const result = await allContentByStrand("languages", "phonics");

    expect(phonemeIdsIn(result!.contentdescriptors)).toEqual(phonemeIds);
    expect(
      new Set(result!.contentdescriptors.map((cd) => cd.keystage)),
    ).toEqual(new Set(["ks2&ks3"]));
  });

  test("selectKeystageAndYears lists the key stage views, not ks2&ks3", async () => {
    const result = selectKeystageAndYears(
      (await getSubjectContent("languages"))!,
    );

    expect(result.keyStages).toEqual(["ks1", "ks2", "ks3", "ks4"]);
  });
});
