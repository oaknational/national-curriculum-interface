import { describe, expect, test } from "vitest";

import {
  parseQueryQueryString,
  paramFilter,
  getYearOrKeyStageFilter,
  getYearOrKeyStageDescription,
  getYearOrKeyStageDescriptionTitle,
  keyStageViewsFromContentDescriptors,
  yearsFromContentDescriptors,
  keyStagesFromContentDescriptors,
  keyStageTabLabel,
  filterByKeyStageOrYear,
  filterSubContentDescriptorsByContentDescriptors,
  filterContentDescriptorsBySubStrandSlug,
  groupSubSubjectsBySubjectId,
  prepareSubjectSelectorData,
  buildStrandMenus,
  groupDescriptors,
} from "./data";

import { fixtureContentDescriptor } from "@/fixtures/builders/contentDescriptor";
import { fixtureSubContentDescriptor } from "@/fixtures/builders/subContentDescriptor";
import { fixtureSubject } from "@/fixtures/builders/subject";
import { fixtureSubSubject } from "@/fixtures/builders/subsubject";
import { fixtureStrand } from "@/fixtures/builders/strand";
import { fixtureSubStrand } from "@/fixtures/builders/subStrand";

test("parseQueryQueryString", () => {
  expect(
    parseQueryQueryString({
      foo: "1",
      bar: "1,2",
      baz: undefined,
      test: ["1", "2"],
    }),
  ).toEqual({
    foo: ["1"],
    bar: ["1", "2"],
    baz: undefined,
    test: ["1", "2"],
  });
});

describe("paramFilter", () => {
  test("with data", () => {
    const input = [{ id: "1" }, { id: "2" }, { id: "3" }, { id: "4" }];
    const output = input.filter(paramFilter({ id: ["2", "3"] }));
    expect(output).toEqual([{ id: "2" }, { id: "3" }]);
  });

  test("empty", () => {
    const input = [{ id: "1" }, { id: "2" }, { id: "3" }, { id: "4" }];
    const output = input.filter(paramFilter());
    expect(output).toEqual(input);
  });
});

describe("groupDescriptors", () => {
  const subStrand = fixtureSubStrand(
    { slug: "word-reading", name: "Word reading" },
    { strandSlug: "reading" },
  );
  const otherSubStrand = fixtureSubStrand(
    { slug: "comprehension", name: "Comprehension" },
    { strandSlug: "reading" },
  );
  const descriptor = fixtureContentDescriptor(
    { slug: "apply-phonics", name: "Apply phonic knowledge" },
    { subStrandSlug: "word-reading" },
  );
  const otherDescriptor = fixtureContentDescriptor(
    { slug: "read-aloud", name: "Read aloud" },
    { subStrandSlug: "comprehension" },
  );
  const subDescriptor = fixtureSubContentDescriptor(
    { slug: "apply-phonics-sub", name: "Sound out unfamiliar words" },
    { contentDescriptorSlug: "apply-phonics" },
  );
  const unrelatedSubDescriptor = fixtureSubContentDescriptor(
    { slug: "read-aloud-sub", name: "Read with expression" },
    { contentDescriptorSlug: "read-aloud" },
  );

  test("nests ordered sub-content descriptors under their descriptor", () => {
    const tree = groupDescriptors(
      subStrand,
      [descriptor],
      [subDescriptor, unrelatedSubDescriptor],
    );

    expect(tree).toEqual([
      {
        contentDescriptor: descriptor,
        subContentDescriptors: [subDescriptor],
      },
    ]);
  });

  test("excludes descriptors belonging to other sub-strands", () => {
    const tree = groupDescriptors(
      otherSubStrand,
      [descriptor, otherDescriptor],
      [],
    );

    expect(tree.map((entry) => entry.contentDescriptor.slug)).toEqual([
      "read-aloud",
    ]);
  });

  test("returns an empty tree when the sub-strand has no descriptors", () => {
    expect(groupDescriptors(subStrand, [], [])).toEqual([]);
  });
});

describe("yearsFromContentDescriptors", () => {
  test("simple", () => {
    const output = yearsFromContentDescriptors([
      fixtureContentDescriptor(
        { slug: "test1", yeargroup: "year1" },
        { subStrandSlug: "test" },
      ),
      fixtureContentDescriptor(
        { slug: "test2", yeargroup: "year2" },
        { subStrandSlug: "test" },
      ),
      fixtureContentDescriptor(
        { slug: "test3", keystage: "ks2", yeargroup: "year6" },
        { subStrandSlug: "test" },
      ),
      fixtureContentDescriptor(
        { slug: "test4", keystage: "ks3", yeargroup: "year3&4" },
        { subStrandSlug: "test" },
      ),
      fixtureContentDescriptor(
        { slug: "test5", yeargroup: "year6" },
        { subStrandSlug: "test" },
      ),
      fixtureContentDescriptor(
        { slug: "test6", yeargroup: "year5&6" },
        { subStrandSlug: "test" },
      ),
    ]);
    expect(output).toEqual(["year1", "year2", "year3&4", "year5&6", "year6"]);
  });
});

describe("keyStagesFromContentDescriptors", () => {
  test("simple", () => {
    const output = keyStagesFromContentDescriptors([
      fixtureContentDescriptor(
        { slug: "test1", keystage: "ks1" },
        { subStrandSlug: "test" },
      ),
      fixtureContentDescriptor(
        { slug: "test2", keystage: "ks2" },
        { subStrandSlug: "test" },
      ),
      fixtureContentDescriptor(
        { slug: "test3", keystage: "ks2", yeargroup: "year6" },
        { subStrandSlug: "test" },
      ),
      fixtureContentDescriptor(
        { slug: "test4", keystage: "ks3" },
        { subStrandSlug: "test" },
      ),
      fixtureContentDescriptor(
        { slug: "test6", yeargroup: "year5&6" },
        { subStrandSlug: "test" },
      ),
      fixtureContentDescriptor(
        { slug: "test7", keystage: "ks4" },
        { subStrandSlug: "test" },
      ),
    ]);
    expect(output).toEqual(["ks1", "ks2", "ks3", "ks4"]);
  });
});

describe("keyStageTabLabel", () => {
  test("years and key stages", () => {
    expect(keyStageTabLabel(["year1"], ["ks3"])).toBe("Key stage & year group");
  });

  test("years only", () => {
    expect(keyStageTabLabel(["year1"], [])).toBe("Year group");
  });

  test("key stages only", () => {
    expect(keyStageTabLabel([], ["ks3"])).toBe("Key stage");
  });

  test("neither falls back to key stage", () => {
    expect(keyStageTabLabel([], [])).toBe("Key stage");
  });
});

describe("filterContentDescriptorsBySubStrandSlug", () => {
  const subStrandA = fixtureSubStrand(
    { slug: "programming" },
    { strandSlug: "computer-science" },
  );
  const subStrandB = fixtureSubStrand(
    { slug: "networks" },
    { strandSlug: "computer-science" },
  );
  const contentDescriptorA = fixtureContentDescriptor(
    { slug: "sequence" },
    { subStrandSlug: "programming" },
  );
  const contentDescriptorB = fixtureContentDescriptor(
    { slug: "packets" },
    { subStrandSlug: "networks" },
  );
  const contentDescriptors = [contentDescriptorA, contentDescriptorB];
  const subStrands = [subStrandA, subStrandB];

  test("returns all descriptors when no sub-strand slug is selected", () => {
    expect(
      filterContentDescriptorsBySubStrandSlug(contentDescriptors, subStrands),
    ).toEqual(contentDescriptors);
  });

  test("returns all descriptors when the selected sub-strand slug is invalid", () => {
    expect(
      filterContentDescriptorsBySubStrandSlug(
        contentDescriptors,
        subStrands,
        "missing",
      ),
    ).toEqual(contentDescriptors);
  });

  test("returns descriptors for the selected sub-strand", () => {
    expect(
      filterContentDescriptorsBySubStrandSlug(
        contentDescriptors,
        subStrands,
        "networks",
      ),
    ).toEqual([contentDescriptorB]);
  });
});

describe("getYearOrKeyStageFilter", () => {
  test("keystage", () => {
    const output = getYearOrKeyStageFilter("ks1");
    expect(output).toEqual({ keystage: ["ks1"], yeargroup: undefined });
  });

  test("yeargroup", () => {
    const output = getYearOrKeyStageFilter("year1");
    expect(output).toEqual({ yeargroup: "year1" });
  });

  test("a key stage's view also matches the cross-phase content taught in it", () => {
    expect(getYearOrKeyStageFilter("ks2")).toEqual({
      keystage: ["ks2", "ks2&ks3"],
      yeargroup: undefined,
    });
    expect(getYearOrKeyStageFilter("ks3")).toEqual({
      keystage: ["ks3", "ks2&ks3"],
      yeargroup: undefined,
    });
  });
});

describe("keyStageViewsFromContentDescriptors", () => {
  test("spreads a cross-phase key stage over the key stages it spans", () => {
    const descriptors = [
      fixtureContentDescriptor(
        { slug: "a", keystage: "ks2" },
        { subStrandSlug: "s" },
      ),
      fixtureContentDescriptor(
        { slug: "b", keystage: "ks2&ks3" },
        { subStrandSlug: "s" },
      ),
      fixtureContentDescriptor(
        { slug: "c", keystage: "ks4" },
        { subStrandSlug: "s" },
      ),
    ];

    expect(keyStageViewsFromContentDescriptors(descriptors)).toEqual([
      "ks2",
      "ks3",
      "ks4",
    ]);
  });
});

describe("getYearOrKeyStageFilter — phases", () => {
  test("maps phase slugs to their combined key stage", () => {
    expect(getYearOrKeyStageFilter("primary")).toEqual({
      keystage: "ks1&ks2",
      yeargroup: undefined,
    });
    expect(getYearOrKeyStageFilter("secondary")).toEqual({
      keystage: "ks3&ks4",
      yeargroup: undefined,
    });
  });

  test("still handles key stages and years", () => {
    expect(getYearOrKeyStageFilter("ks1")).toEqual({
      keystage: ["ks1"],
      yeargroup: undefined,
    });
    expect(getYearOrKeyStageFilter("year3")).toEqual({ yeargroup: "year3" });
  });
});

describe("keyStageTabLabel — phase mode", () => {
  test("returns 'Phase' when grouped by phase, regardless of years/keyStages", () => {
    expect(keyStageTabLabel([], ["ks1&ks2", "ks3&ks4"], true)).toBe("Phase");
    expect(keyStageTabLabel(["year1"], [], true)).toBe("Phase");
  });

  test("keeps existing labels when not grouped by phase", () => {
    expect(keyStageTabLabel(["year1"], ["ks3"])).toBe("Key stage & year group");
    expect(keyStageTabLabel(["year1"], [])).toBe("Year group");
    expect(keyStageTabLabel([], ["ks3"])).toBe("Key stage");
  });
});

describe("getYearOrKeyStageDescription", () => {
  const subsubject = fixtureSubSubject(
    {
      slug: "maths",
      ks1_description: "KS1 maths description",
      ks2_description: "KS2 maths description",
      ks3_description: "KS3 maths description",
      ks4_description: "KS4 maths description",
    },
    { subjectSlug: "maths" },
  );

  test("returns the correct keystage description when given a keystage", () => {
    expect(getYearOrKeyStageDescription("ks1", subsubject)).toBe(
      "KS1 maths description",
    );
    expect(getYearOrKeyStageDescription("ks2", subsubject)).toBe(
      "KS2 maths description",
    );
  });

  test("returns the correct keystage description when given a yeargroup", () => {
    expect(getYearOrKeyStageDescription("year1", subsubject)).toBe(
      "KS1 maths description",
    );
    expect(getYearOrKeyStageDescription("year2", subsubject)).toBe(
      "KS1 maths description",
    );
    expect(getYearOrKeyStageDescription("year3", subsubject)).toBe(
      "KS2 maths description",
    );
    expect(getYearOrKeyStageDescription("year5&6", subsubject)).toBe(
      "KS2 maths description",
    );
  });
});

describe("getYearOrKeyStageDescriptionTitle", () => {
  test("titles English descriptions 'Key stage overview' for key stages and year groups", () => {
    for (const slug of ["ks1", "ks2", "ks3", "ks4", "year1", "year3&4"]) {
      expect(getYearOrKeyStageDescriptionTitle("english", slug)).toBe(
        "Key stage overview",
      );
    }
  });

  test("titles other sub-subjects' descriptions with the key stage or year group", () => {
    expect(getYearOrKeyStageDescriptionTitle("maths", "ks3")).toBe(
      "Key stage 3",
    );
    expect(getYearOrKeyStageDescriptionTitle("maths", "year1")).toBe("Year 1");
  });
});

describe("filterByKeyStageOrYear", () => {
  const items = [
    fixtureContentDescriptor(
      { slug: "test-1", keystage: "ks1" },
      { subStrandSlug: "unknown" },
    ),
    fixtureContentDescriptor(
      { slug: "test-1", keystage: "ks2" },
      { subStrandSlug: "unknown" },
    ),
    fixtureContentDescriptor(
      { slug: "test-1", keystage: "ks3" },
      { subStrandSlug: "unknown" },
    ),
    fixtureContentDescriptor(
      { slug: "test-1", keystage: "ks4" },
      { subStrandSlug: "unknown" },
    ),
    fixtureContentDescriptor(
      { slug: "test-1", keystage: "ks1", yeargroup: "year1" },
      { subStrandSlug: "unknown" },
    ),
    fixtureContentDescriptor(
      { slug: "test-1", keystage: "ks1", yeargroup: "year2" },
      { subStrandSlug: "unknown" },
    ),
  ];

  test("by key stage", () => {
    const result = filterByKeyStageOrYear(items, "ks4");
    expect(result).toEqual([items[3]]);
  });

  test("by yeargroup", () => {
    const result = filterByKeyStageOrYear(items, "year1");
    expect(result).toEqual([items[4]]);
  });
});

describe("filterSubContentDescriptorsByContentDescriptors", () => {
  test("only subContentDescriptors with matching contentDescriptors", () => {
    const cds = [
      fixtureContentDescriptor(
        { slug: "test-1" },
        { subStrandSlug: "unknown" },
      ),
      fixtureContentDescriptor(
        { slug: "test-2" },
        { subStrandSlug: "unknown" },
      ),
    ];
    const subCds = [
      fixtureSubContentDescriptor(
        { slug: "sub-test-1" },
        { contentDescriptorSlug: "test-1" },
      ),
      fixtureSubContentDescriptor(
        { slug: "sub-test-2" },
        { contentDescriptorSlug: "test-1" },
      ),
      fixtureSubContentDescriptor(
        { slug: "sub-test-3" },
        { contentDescriptorSlug: "test-2" },
      ),
      fixtureSubContentDescriptor(
        { slug: "sub-test-4" },
        { contentDescriptorSlug: "test-2" },
      ),
    ];
    const result = filterSubContentDescriptorsByContentDescriptors(subCds, [
      cds[1]!,
    ]);
    expect(result).toEqual([subCds[2], subCds[3]]);
  });
});

describe("prepareSubjectSelectorData", () => {
  test("sorts non-science subjects alphabetically", () => {
    const subjects = [
      fixtureSubject({ slug: "maths", name: "Maths" }),
      fixtureSubject({ slug: "art", name: "Art" }),
      fixtureSubject({ slug: "history", name: "History" }),
    ];
    const subsubjects = subjects.map((s) =>
      fixtureSubSubject({ slug: s.slug }, { subjectSlug: s.slug }),
    );

    const { nonScienceSubjects } = prepareSubjectSelectorData(
      subjects,
      subsubjects,
    );

    expect(nonScienceSubjects.map((s) => s.subject.name)).toEqual([
      "Art",
      "History",
      "Maths",
    ]);
  });

  test("separates the sciences subject", () => {
    const sciences = fixtureSubject({
      slug: "the-sciences",
      name: "The sciences",
    });
    const maths = fixtureSubject({ slug: "maths", name: "Maths" });
    const biology = fixtureSubSubject(
      { slug: "biology", name: "Biology" },
      { subjectSlug: "the-sciences" },
    );
    const mathsSs = fixtureSubSubject(
      { slug: "maths" },
      { subjectSlug: "maths" },
    );

    const { nonScienceSubjects, sciencesSubject, sciencesSubsubjects } =
      prepareSubjectSelectorData([sciences, maths], [biology, mathsSs]);

    expect(sciencesSubject).toBe(sciences);
    expect(sciencesSubsubjects).toEqual([biology]);
    expect(nonScienceSubjects).toHaveLength(1);
    expect(nonScienceSubjects[0]?.subject).toBe(maths);
  });

  test("sorts sciences subsubjects alphabetically", () => {
    const sciences = fixtureSubject({
      slug: "the-sciences",
      name: "The sciences",
    });
    const chemistry = fixtureSubSubject(
      { slug: "chemistry", name: "Chemistry" },
      { subjectSlug: "the-sciences" },
    );
    const biology = fixtureSubSubject(
      { slug: "biology", name: "Biology" },
      { subjectSlug: "the-sciences" },
    );

    const { sciencesSubsubjects } = prepareSubjectSelectorData(
      [sciences],
      [chemistry, biology],
    );

    expect(sciencesSubsubjects.map((s) => s.name)).toEqual([
      "Biology",
      "Chemistry",
    ]);
  });

  test("uses the subsubject matching the subject slug as parent", () => {
    const subject = fixtureSubject({ slug: "english", name: "English" });
    const parent = fixtureSubSubject(
      { slug: "english", name: "English" },
      { subjectSlug: "english" },
    );
    const child = fixtureSubSubject(
      { slug: "english-literature", name: "English literature" },
      { subjectSlug: "english" },
    );

    const { nonScienceSubjects } = prepareSubjectSelectorData(
      [subject],
      [child, parent],
    );

    expect(nonScienceSubjects[0]?.parent).toBe(parent);
    expect(nonScienceSubjects[0]?.children).toEqual([child]);
  });

  test("sorts children alphabetically", () => {
    const subject = fixtureSubject({ slug: "english", name: "English" });
    const parent = fixtureSubSubject(
      { slug: "english", name: "English" },
      { subjectSlug: "english" },
    );
    const litChild = fixtureSubSubject(
      { slug: "english-literature", name: "English literature" },
      { subjectSlug: "english" },
    );
    const langChild = fixtureSubSubject(
      { slug: "english-language", name: "English language" },
      { subjectSlug: "english" },
    );

    const { nonScienceSubjects } = prepareSubjectSelectorData(
      [subject],
      [parent, litChild, langChild],
    );

    expect(nonScienceSubjects[0]?.children.map((c) => c.name)).toEqual([
      "English language",
      "English literature",
    ]);
  });

  test("omits subjects with no matching subsubjects", () => {
    const subjects = [
      fixtureSubject({ slug: "art", name: "Art" }),
      fixtureSubject({ slug: "maths", name: "Maths" }),
    ];
    const subsubjects = [
      fixtureSubSubject({ slug: "maths" }, { subjectSlug: "maths" }),
    ];

    const { nonScienceSubjects } = prepareSubjectSelectorData(
      subjects,
      subsubjects,
    );

    expect(nonScienceSubjects.map((s) => s.subject.slug)).toEqual(["maths"]);
  });

  test("returns empty results for empty inputs", () => {
    const { nonScienceSubjects, sciencesSubject, sciencesSubsubjects } =
      prepareSubjectSelectorData([], []);

    expect(nonScienceSubjects).toEqual([]);
    expect(sciencesSubject).toBeUndefined();
    expect(sciencesSubsubjects).toEqual([]);
  });
});

describe("buildStrandMenus", () => {
  const subsubjectSlug = "maths";

  test("returns empty array for empty strands input", () => {
    expect(buildStrandMenus([], [], [])).toEqual([]);
  });

  test("groups substrands under their parent strand", () => {
    const strand = fixtureStrand(
      { slug: "number" },
      { subSubjectSlug: subsubjectSlug },
    );
    const subStrand = fixtureSubStrand(
      { slug: "counting" },
      { strandSlug: strand.slug },
    );
    const cd = fixtureContentDescriptor(
      { slug: "cd-1" },
      { subStrandSlug: subStrand.slug },
    );

    const result = buildStrandMenus([strand], [subStrand], [cd]);

    expect(result).toEqual([
      {
        title: { id: "number", text: "Number", href: "#number" },
        menuItems: [
          {
            id: "number-counting",
            text: "Counting",
            href: "#number-counting",
          },
        ],
      },
    ]);
  });

  test("excludes substrands with no content descriptors", () => {
    const strand = fixtureStrand(
      { slug: "number" },
      { subSubjectSlug: subsubjectSlug },
    );
    const withCd = fixtureSubStrand(
      { slug: "counting" },
      { strandSlug: strand.slug },
    );
    const withoutCd = fixtureSubStrand(
      { slug: "ordering" },
      { strandSlug: strand.slug },
    );
    const cd = fixtureContentDescriptor(
      { slug: "cd-1" },
      { subStrandSlug: withCd.slug },
    );

    const result = buildStrandMenus([strand], [withCd, withoutCd], [cd]);

    expect(result[0]?.menuItems).toHaveLength(1);
    expect(result[0]?.menuItems[0]?.id).toBe("number-counting");
  });

  test("excludes substrands that duplicate their strand, even with content descriptors", () => {
    const strand = fixtureStrand(
      { slug: "number" },
      { subSubjectSlug: subsubjectSlug },
    );
    const real = fixtureSubStrand(
      { slug: "counting" },
      { strandSlug: strand.slug },
    );
    const duplicate = fixtureSubStrand(
      { slug: "number", duplicatesStrand: true },
      { strandSlug: strand.slug },
    );
    const cds = [
      fixtureContentDescriptor({ slug: "cd-1" }, { subStrandSlug: real.slug }),
      fixtureContentDescriptor(
        { slug: "cd-2" },
        { subStrandSlug: duplicate.slug },
      ),
    ];

    const result = buildStrandMenus([strand], [real, duplicate], cds);

    expect(result[0]?.menuItems).toHaveLength(1);
    expect(result[0]?.menuItems[0]?.id).toBe("number-counting");
  });

  test("orders substrands by their parent strand references", () => {
    const strand = fixtureStrand(
      { slug: "number" },
      { subSubjectSlug: subsubjectSlug },
    );
    const first = fixtureSubStrand(
      { slug: "counting" },
      { strandSlug: strand.slug },
    );
    const second = fixtureSubStrand(
      { slug: "ordering" },
      { strandSlug: strand.slug },
    );
    const cds = [
      fixtureContentDescriptor({ slug: "cd-1" }, { subStrandSlug: first.slug }),
      fixtureContentDescriptor(
        { slug: "cd-2" },
        { subStrandSlug: second.slug },
      ),
    ];

    const result = buildStrandMenus(
      [
        {
          ...strand,
        },
      ],
      [first, second],
      cds,
    );

    expect(result[0]?.menuItems.map((item) => item.id)).toEqual([
      "number-counting",
      "number-ordering",
    ]);
  });

  test("returns empty menuItems for a strand with no matching substrands", () => {
    const strand = fixtureStrand(
      { slug: "number" },
      { subSubjectSlug: subsubjectSlug },
    );

    const result = buildStrandMenus([strand], [], []);

    expect(result).toEqual([
      {
        title: { id: "number", text: "Number", href: "#number" },
        menuItems: [],
      },
    ]);
  });
});

describe("groupSubSubjectsBySubjectId", () => {
  test("groups subsubjects by their subject id", () => {
    const maths = fixtureSubject({ slug: "maths" });
    const english = fixtureSubject({ slug: "english" });
    const a = fixtureSubSubject({ slug: "maths" }, { subjectSlug: "maths" });
    const b = fixtureSubSubject(
      { slug: "english" },
      { subjectSlug: "english" },
    );
    const c = fixtureSubSubject(
      { slug: "english-lang" },
      { subjectSlug: "english" },
    );

    const result = groupSubSubjectsBySubjectId([a, b, c]);

    expect(result.get(maths._id)).toEqual([a]);
    expect(result.get(english._id)).toEqual([b, c]);
  });

  test("skips subsubjects with no subject id", () => {
    const a = fixtureSubSubject(
      { slug: "orphan", _subjectId: undefined },
      { subjectSlug: "orphan" },
    );

    const result = groupSubSubjectsBySubjectId([a]);

    expect(result.size).toBe(0);
  });

  test("returns an empty map for an empty input", () => {
    expect(groupSubSubjectsBySubjectId([])).toEqual(new Map());
  });
});
