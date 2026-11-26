import { describe, expect, test } from "vitest";

import {
  ContractContentDescriptorSchema,
  ContractGlossarySchema,
  ContractStrandSchema,
  ContractSubContentDescriptorSchema,
  ContractSubjectSchema,
  ContractSubStrandSchema,
  ContractSubSubjectSchema,
} from "./contract";

describe("ContractGlossarySchema", () => {
  const glossary = {
    id: "glossary-1",
    name: "Adverb",
    description: "Modifies a verb.",
    subjectId: "english-subsubject",
    examples: [
      "Sample 1 for the Adverb glossary entry, created to demonstrate the examples display.",
      "They arrived yesterday.",
    ],
  };

  test("maps the export to the UI shape and preserves the subject and example order", () => {
    const { id: _id, ...fields } = glossary;
    expect(ContractGlossarySchema.parse(glossary)).toEqual(fields);
  });

  test("defaults absent examples and rejects malformed records", () => {
    expect(
      ContractGlossarySchema.parse({ ...glossary, examples: undefined })
        .examples,
    ).toEqual([]);
    expect(
      ContractGlossarySchema.safeParse({ ...glossary, subjectId: undefined })
        .success,
    ).toBe(false);
    expect(
      ContractGlossarySchema.safeParse({ ...glossary, examples: [42] }).success,
    ).toBe(false);
  });
});

describe("ContractSubjectSchema", () => {
  test("maps id/title to _id/name and keeps slug", () => {
    expect(
      ContractSubjectSchema.parse({
        id: "subj-1",
        slug: "mathematics",
        title: "Mathematics",
      }),
    ).toEqual({ _id: "subj-1", slug: "mathematics", name: "Mathematics" });
  });
});

describe("ContractStrandSchema", () => {
  const base = {
    id: "strand-1",
    slug: "reading",
    title: "Reading",
    description: "Reading strand.",
  };

  test("keeps every delivery subject and picks the first as the single parent", () => {
    expect(
      ContractStrandSchema.parse({
        ...base,
        deliverySubjectIds: ["subsubject-a", "subsubject-b"],
      }),
    ).toEqual({
      _id: "strand-1",
      slug: "reading",
      name: "Reading",
      description: "Reading strand.",
      _subSubjectId: "subsubject-a",
      deliverySubjectIds: ["subsubject-a", "subsubject-b"],
    });
  });

  test("maps an empty delivery list to a null parent", () => {
    expect(
      ContractStrandSchema.parse({ ...base, deliverySubjectIds: [] })
        ._subSubjectId,
    ).toBeNull();
  });
});

describe("ContractSubStrandSchema", () => {
  const base = {
    id: "substrand-1",
    slug: "word-reading",
    title: "Word reading",
    strandId: "strand-1",
    stem: "Pupils should be taught",
    statement: "Pupils should be taught to",
  };

  test("maps strandId and passes the stem and statement through", () => {
    expect(
      ContractSubStrandSchema.parse({ ...base, description: "A description." }),
    ).toEqual({
      _id: "substrand-1",
      slug: "word-reading",
      name: "Word reading",
      description: "A description.",
      stem: "Pupils should be taught",
      statement: "Pupils should be taught to",
      _strandId: "strand-1",
      duplicatesStrand: false,
    });
  });

  test("maps a null description to undefined and keeps a null stem and statement", () => {
    const result = ContractSubStrandSchema.parse({
      ...base,
      description: null,
      stem: null,
      statement: null,
    });
    expect(result.description).toBeUndefined();
    expect(result.stem).toBeNull();
    expect(result.statement).toBeNull();
  });

  test("keeps a null statement, which is what an unaggregatable sub-strand gets", () => {
    const result = ContractSubStrandSchema.parse({
      ...base,
      description: null,
      statement: null,
    });
    expect(result.statement).toBeNull();
  });

  test("accepts an export from before the statement field existed", () => {
    const { statement: _statement, ...withoutStatement } = base;
    const result = ContractSubStrandSchema.parse({
      ...withoutStatement,
      description: null,
    });
    expect(result.statement).toBeUndefined();
  });

  test("passes duplicatesStrand through when true", () => {
    const result = ContractSubStrandSchema.parse({
      ...base,
      description: null,
      duplicatesStrand: true,
    });
    expect(result.duplicatesStrand).toBe(true);
  });

  test("defaults duplicatesStrand to false for an export from before the field existed", () => {
    const result = ContractSubStrandSchema.parse({
      ...base,
      description: null,
    });
    expect(result.duplicatesStrand).toBe(false);
  });

  test("keeps the whole delivery list, unlike strands which collapse to one", () => {
    expect(
      ContractSubStrandSchema.parse({
        ...base,
        description: null,
        deliverySubjectIds: ["biology-id", "chemistry-id", "physics-id"],
      }).deliverySubjectIds,
    ).toEqual(["biology-id", "chemistry-id", "physics-id"]);
  });

  test("leaves delivery subjects undefined when the export omits them", () => {
    expect(
      ContractSubStrandSchema.parse({ ...base, description: null })
        .deliverySubjectIds,
    ).toBeUndefined();
  });
});

describe("ContractSubSubjectSchema", () => {
  const base = {
    id: "subsubject-1",
    slug: "mathematics",
    title: "Mathematics",
    subjectGroupId: "subject-1",
    rationale: "Rationale.",
    toolsAndDatasets: "Tools text.",
    aims: [{ title: "Aim one" }, { title: "Aim two" }],
    descriptions: {
      "key-stage-1": "KS1 desc",
      "key-stage-2": "KS2 desc",
      "key-stage-3": null,
    },
  };

  test("maps the relational shape onto the Store subsubject shape", () => {
    expect(ContractSubSubjectSchema.parse(base)).toEqual({
      _id: "subsubject-1",
      slug: "mathematics",
      name: "Mathematics",
      _subjectId: "subject-1",
      rationale: "Rationale.",
      aims: ["Aim one", "Aim two"],
      tools_and_datasets: "Tools text.",
      subject_practices: undefined,
      ks1_description: "KS1 desc",
      ks2_description: "KS2 desc",
      // null and missing descriptions both collapse to "".
      ks3_description: "",
      ks4_description: "",
    });
  });

  test("maps a null toolsAndDatasets to an empty string", () => {
    const result = ContractSubSubjectSchema.parse({
      ...base,
      toolsAndDatasets: null,
    });
    expect(result.tools_and_datasets).toBe("");
  });

  test("passes a structured subjectPractices object through", () => {
    const result = ContractSubSubjectSchema.parse({
      ...base,
      subjectPractices: {
        title: "Mathematical practices",
        practices: [{ name: "Represent", statements: ["model situations"] }],
      },
    });
    expect(result.subject_practices?.title).toBe("Mathematical practices");
    expect(result.subject_practices?.practices).toHaveLength(1);
  });
});

describe("ContractContentDescriptorSchema", () => {
  const base = {
    id: "cd-1",
    slug: "cd-1",
    title: "read words",
    type: "group",
    connector: "to",
    substrandId: "substrand-1",
    keystages: ["key-stage-1"],
    yeargroups: [] as string[],
    guidances: [] as { title: string; type: string }[],
  };

  test("maps core fields and _subStrandId", () => {
    const result = ContractContentDescriptorSchema.parse(base);
    expect(result).toMatchObject({
      _id: "cd-1",
      slug: "cd-1",
      name: "read words",
      connector: "to",
      _subStrandId: "substrand-1",
      keystage: "ks1",
    });
    expect(result.yeargroup).toBeUndefined();
  });

  test.each([
    ["group", "content-descriptor"],
    ["group-single", "content-descriptor"],
    ["word-list", "word-list"],
    ["higher", "higher"],
    ["choice-set", "choice-set"],
    ["phoneme", "phoneme"],
  ])("maps pipeline type %s to sanity type %s", (pipelineType, sanityType) => {
    expect(
      ContractContentDescriptorSchema.parse({ ...base, type: pipelineType })
        .type,
    ).toBe(sanityType);
  });

  test("throws on a type outside the closed vocabulary", () => {
    expect(() =>
      ContractContentDescriptorSchema.parse({ ...base, type: "nonsense" }),
    ).toThrow();
  });

  test("keeps a null connector", () => {
    expect(
      ContractContentDescriptorSchema.parse({ ...base, connector: null })
        .connector,
    ).toBeNull();
  });

  describe("key stages", () => {
    test("combines and sorts adjacent stages regardless of input order", () => {
      expect(
        ContractContentDescriptorSchema.parse({
          ...base,
          keystages: ["key-stage-2", "key-stage-1"],
        }).keystage,
      ).toBe("ks1&ks2");
    });

    test("combines ks3 and ks4", () => {
      expect(
        ContractContentDescriptorSchema.parse({
          ...base,
          keystages: ["key-stage-3", "key-stage-4"],
        }).keystage,
      ).toBe("ks3&ks4");
    });

    test("combines ks2 and ks3, the phoneme coverage", () => {
      expect(
        ContractContentDescriptorSchema.parse({
          ...base,
          keystages: ["key-stage-2", "key-stage-3"],
        }).keystage,
      ).toBe("ks2&ks3");
    });

    test("throws for an unknown stage slug rather than hiding bad data", () => {
      expect(() =>
        ContractContentDescriptorSchema.parse({
          ...base,
          keystages: ["key-stage-9"],
        }),
      ).toThrow();
    });

    test("throws for a non-adjacent stage combination", () => {
      expect(() =>
        ContractContentDescriptorSchema.parse({
          ...base,
          keystages: ["key-stage-1", "key-stage-3"],
        }),
      ).toThrow();
    });
  });

  describe("year groups", () => {
    test("combines and sorts adjacent years", () => {
      expect(
        ContractContentDescriptorSchema.parse({
          ...base,
          yeargroups: ["year-4", "year-3"],
        }).yeargroup,
      ).toBe("year3&4");
    });

    test("throws for an unparseable year group slug", () => {
      expect(() =>
        ContractContentDescriptorSchema.parse({
          ...base,
          yeargroups: ["year-x"],
        }),
      ).toThrow();
    });

    test("throws for an unsupported year group combination", () => {
      expect(() =>
        ContractContentDescriptorSchema.parse({
          ...base,
          yeargroups: ["year-1", "year-3"],
        }),
      ).toThrow();
    });
  });

  describe("guidances", () => {
    test("splits example guidance from supporting guidance, preserving order", () => {
      const result = ContractContentDescriptorSchema.parse({
        ...base,
        guidances: [
          { title: "support A", type: "guidance" },
          { title: "example A", type: "example" },
          { title: "support B", type: "guidance" },
          { title: "example B", type: "example" },
        ],
      });
      expect(result.supporting_guidance).toEqual(["support A", "support B"]);
      expect(result.examples).toEqual(["example A", "example B"]);
    });

    test("yields empty arrays when there is no guidance", () => {
      const result = ContractContentDescriptorSchema.parse(base);
      expect(result.supporting_guidance).toEqual([]);
      expect(result.examples).toEqual([]);
    });
  });

  describe("phonemes", () => {
    const phoneme = {
      ...base,
      title:
        "/i:/ \nSynthetic phonics row 2. The cells contain invented display values, not pronunciation guidance.",
      type: "phoneme",
      connector: null,
      keystages: ["key-stage-2", "key-stage-3"],
      languageVariants: [
        { language: "french", graphemes: "not used in French" },
        {
          language: "german",
          graphemes: "de-ü-2",
          examples: "demo-german-2a, demo-german-2b",
        },
      ],
    };

    test("keeps the whole name, line break and all", () => {
      expect(ContractContentDescriptorSchema.parse(phoneme).name).toBe(
        "/i:/ \nSynthetic phonics row 2. The cells contain invented display values, not pronunciation guidance.",
      );
    });

    test("passes languageVariants through unchanged", () => {
      expect(
        ContractContentDescriptorSchema.parse(phoneme).languageVariants,
      ).toEqual(phoneme.languageVariants);
    });

    test("leaves languageVariants off a descriptor without variants", () => {
      expect(
        ContractContentDescriptorSchema.parse({
          ...base,
          languageVariants: [],
        }),
      ).not.toHaveProperty("languageVariants");
    });

    test("accepts an export from before languageVariants existed", () => {
      expect(ContractContentDescriptorSchema.parse(base)).not.toHaveProperty(
        "languageVariants",
      );
    });
  });
});

describe("ContractSubContentDescriptorSchema", () => {
  const base = {
    id: "scd-1",
    slug: "scd-1",
    title: "recognise words",
    type: "content",
    connector: null,
    contentDescriptorId: "cd-1",
    guidances: [] as { title: string; type: string }[],
  };

  test("maps core fields", () => {
    expect(ContractSubContentDescriptorSchema.parse(base)).toMatchObject({
      _id: "scd-1",
      slug: "scd-1",
      name: "recognise words",
      connector: null,
      _contentDescriptorId: "cd-1",
    });
  });

  test.each([
    ["content", "sub-content-descriptor"],
    ["single", "single"],
    ["higher", "higher"],
    ["choice", "choice"],
    ["word", "word"],
  ])("maps pipeline type %s to sanity type %s", (pipelineType, sanityType) => {
    expect(
      ContractSubContentDescriptorSchema.parse({ ...base, type: pipelineType })
        .type,
    ).toBe(sanityType);
  });

  test("throws on a type outside the closed vocabulary", () => {
    expect(() =>
      ContractSubContentDescriptorSchema.parse({ ...base, type: "nonsense" }),
    ).toThrow();
  });

  test("splits example guidance from supporting guidance", () => {
    const result = ContractSubContentDescriptorSchema.parse({
      ...base,
      guidances: [
        { title: "support", type: "guidance" },
        { title: "example", type: "example" },
      ],
    });
    expect(result.supporting_guidance).toEqual(["support"]);
    expect(result.examples).toEqual(["example"]);
  });
});
