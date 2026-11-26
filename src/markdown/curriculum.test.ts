import { describe, expect, it } from "vitest";

import {
  curriculumSlice,
  glossaryMarkdown,
  subjectOverview,
} from "./curriculum";

import { ContentDescriptorSchema } from "@/schemas/ContentDescriptor";
import { SubContentDescriptorSchema } from "@/schemas/SubContentDescriptor";
import { SubSubjectSchema } from "@/schemas/SubSubject";
import type {
  SubjectTree,
  YearAndKeyStageContent,
} from "@/utils/store-helpers";

const parent = ContentDescriptorSchema.parse({
  _id: "parent",
  slug: "parent",
  _subStrandId: "sub-strand",
  name: "calculate $$\\frac{1}{2}$$",
  connector: "to",
  type: "higher",
  keystage: "ks2",
  supporting_guidance: ["First point", "Second point\nSecond line"],
  examples: ["Example A", "Example B"],
});
const child = SubContentDescriptorSchema.parse({
  _id: "child",
  slug: "child",
  _contentDescriptorId: "parent",
  name: "add $$x^2$$",
  type: "higher",
  supporting_guidance: ["Child guidance"],
  examples: "Child example",
});
function slice(
  overrides: Partial<YearAndKeyStageContent> = {},
): YearAndKeyStageContent {
  return {
    subSubject: SubSubjectSchema.parse({
      _id: "subject",
      slug: "mathematics",
      name: "Mathematics",
    }),
    strands: [
      {
        _id: "strand",
        slug: "number",
        name: "Number",
        deliverySubjectIds: ["subject"],
      },
    ],
    subStrands: [
      {
        _id: "sub-strand",
        slug: "fractions",
        name: "Fractions",
        _strandId: "strand",
        duplicatesStrand: false,
        statement: "Pupils should be taught",
        deliverySubjectSlugs: [],
        strandDeliverySubjectSlugs: [],
      },
    ],
    contentdescriptors: [parent],
    subcontentdescriptors: [child],
    ...overrides,
  };
}

describe("curriculum Markdown", () => {
  it("shows an identical parent/sub-strand title and description once, including older unflagged data", () => {
    const data = slice();
    data.strands[0]!.name = "Appreciation and analysis";
    data.strands[0]!.description = "A shared description.";
    data.subStrands[0]!.name = "Appreciation and analysis";
    data.subStrands[0]!.description = " A shared\n description. ";
    const output = curriculumSlice(data);
    expect(output.match(/^#+ Appreciation and analysis$/gm)).toHaveLength(1);
    expect(output.match(/A shared description\./g)).toHaveLength(1);
    expect(output).toContain("### Key stage 2\n\n- **Higher:** calculate");
    expect(output).toContain("calculate $\\frac{1}{2}$");
    expect(output).toContain("add $x^2$");
  });

  it("retains a distinct sub-strand description even when its title matches", () => {
    const data = slice();
    data.subStrands[0]!.name = data.strands[0]!.name;
    data.strands[0]!.description = "Parent description.";
    data.subStrands[0]!.description = "Distinct child description.";
    const output = curriculumSlice(data);
    expect(output).toContain("## Number\n\nParent description.");
    expect(output).toContain("### Number\n\nDistinct child description.");
  });

  it("honours the duplicate flag while retaining distinct child context", () => {
    const data = slice();
    data.subStrands[0]!.duplicatesStrand = true;
    data.subStrands[0]!.description = "Distinct child context.";
    const output = curriculumSlice(data);
    expect(output).not.toContain("### Fractions");
    expect(output).toContain("Distinct child context.");
    expect(output).toContain("### Key stage 2");
    expect(output).toContain("First point");
  });

  it("places parent guidance and examples before children, keeping child guidance with the child", () => {
    const output = curriculumSlice(
      slice({
        contentdescriptors: [
          {
            ...parent,
            supporting_guidance: "Parent guidance",
            examples: "Parent example",
          },
        ],
      }),
    );
    expect(output.indexOf("Parent example")).toBeLessThan(
      output.indexOf("add $x^2$"),
    );
    expect(output).toContain(
      "    **Non-statutory guidance**\n    \n    - Child guidance",
    );
    expect(output).toContain(
      "  > **Non-statutory guidance**\n  > \n  > - Parent guidance",
    );
    expect(output.indexOf("Parent guidance")).toBeLessThan(
      output.indexOf("Parent example"),
    );
  });

  it("uses one stage heading with a bullet per descriptor and no invented statutory headings", () => {
    const output = curriculumSlice(
      slice({
        contentdescriptors: [
          {
            ...parent,
            _id: "first",
            name: "First statement",
            type: "content-descriptor",
            connector: null,
            supporting_guidance: null,
            examples: null,
          },
          {
            ...parent,
            _id: "second",
            name: "Second statement",
            type: "content-descriptor",
            connector: null,
            supporting_guidance: null,
            examples: null,
          },
        ],
        subcontentdescriptors: [],
      }),
    );
    expect(output).toContain(
      "#### Key stage 2\n\n- First statement\n\n- Second statement",
    );
    expect(output.match(/^#### Key stage 2$/gm)).toHaveLength(1);
    expect(output).not.toContain("Statutory statements");
    expect(output).not.toContain("Statutory sub-statements");
  });

  it("groups child bullets under their own parent and keeps child guidance nested", () => {
    const output = curriculumSlice(
      slice({
        contentdescriptors: [
          {
            ...parent,
            name: " Parent statement ",
            type: "content-descriptor",
            connector: null,
            supporting_guidance: null,
            examples: null,
          },
          {
            ...parent,
            _id: "sibling",
            name: "Sibling statement",
            type: "content-descriptor",
            connector: null,
            supporting_guidance: null,
            examples: null,
          },
        ],
        subcontentdescriptors: [
          {
            ...child,
            name: "First child",
            type: "sub-content-descriptor",
            supporting_guidance: "Child guidance",
            examples: null,
          },
          {
            ...child,
            _id: "second-child",
            name: "Second child",
            type: "sub-content-descriptor",
            supporting_guidance: null,
            examples: null,
          },
        ],
      }),
    );
    expect(output).toContain(
      "- Parent statement\n  \n  - First child\n    \n    **Non-statutory guidance**\n    \n    - Child guidance\n  \n  - Second child\n\n- Sibling statement",
    );
    expect(output).not.toContain("Statutory sub-statements");
  });

  it("groups a sub-strand's statements under one heading per stage, retaining their order and children", () => {
    const ks2First = {
      ...parent,
      _id: "ks2-first",
      name: "First KS2 statement",
    };
    const ks1First = {
      ...parent,
      _id: "ks1-first",
      name: "First KS1 statement",
      keystage: "ks1" as const,
    };
    const ks2Second = {
      ...parent,
      _id: "ks2-second",
      name: "Second KS2 statement",
    };
    const ks1Second = {
      ...ks1First,
      _id: "ks1-second",
      name: "Second KS1 statement",
    };
    const output = curriculumSlice(
      slice({
        contentdescriptors: [ks2First, ks1First, ks2Second, ks1Second],
        subcontentdescriptors: [
          { ...child, _contentDescriptorId: ks2First._id },
        ],
      }),
    );
    expect(output.match(/^#### Key stage 1$/gm)).toHaveLength(1);
    expect(output.match(/^#### Key stage 2$/gm)).toHaveLength(1);
    const [, ks1 = "", ks2 = ""] = output.split(/^#### /m);
    expect(ks1).toContain("First KS1 statement");
    expect(ks1).toContain("Second KS1 statement");
    expect(ks1).not.toContain("KS2 statement");
    expect(ks1.indexOf("First KS1 statement")).toBeLessThan(
      ks1.indexOf("Second KS1 statement"),
    );
    expect(ks2).toContain("First KS2 statement");
    expect(ks2).toContain("Second KS2 statement");
    expect(ks2.indexOf("First KS2 statement")).toBeLessThan(
      ks2.indexOf("Child guidance"),
    );
    expect(ks2.indexOf("Child guidance")).toBeLessThan(
      ks2.indexOf("Second KS2 statement"),
    );
    expect(ks2).toContain("add $x^2$");
  });

  it("keeps year-specific statements separate from each other and whole-stage content", () => {
    const output = curriculumSlice(
      slice({
        contentdescriptors: [
          {
            ...parent,
            _id: "year4",
            name: "Year four content",
            yeargroup: "year4",
          },
          {
            ...parent,
            _id: "year3-a",
            name: "First year three content",
            yeargroup: "year3",
          },
          {
            ...parent,
            _id: "year3-b",
            name: "Second year three content",
            yeargroup: "year3",
          },
          { ...parent, _id: "whole-stage", name: "Whole stage content" },
        ],
        subcontentdescriptors: [],
      }),
    );
    expect(output.match(/^#### Key stage 2$/gm)).toHaveLength(1);
    expect(output.match(/^#### Year 3$/gm)).toHaveLength(1);
    expect(output.match(/^#### Year 4$/gm)).toHaveLength(1);
    const year3 = output.split("#### Year 3")[1]!.split("#### Year 4")[0]!;
    expect(year3).toContain("First year three content");
    expect(year3).toContain("Second year three content");
    expect(year3).not.toContain("Year four content");
    expect(year3).not.toContain("Whole stage content");
  });

  it("keeps stage groups inside their own sub-strands", () => {
    const data = slice();
    data.subStrands.push({
      ...data.subStrands[0]!,
      _id: "second-sub-strand",
      name: "Decimals",
    });
    data.contentdescriptors.push({
      ...parent,
      _id: "decimal",
      _subStrandId: "second-sub-strand",
      name: "Decimal content",
    });
    const output = curriculumSlice(data);
    expect(output.match(/^#### Key stage 2$/gm)).toHaveLength(2);
    const [fractions = "", decimals = ""] = output.split("### Decimals");
    expect(fractions).toContain("calculate $\\frac{1}{2}$");
    expect(fractions).not.toContain("Decimal content");
    expect(decimals).toContain("#### Key stage 2");
    expect(decimals).toContain("Decimal content");
  });

  it("retains hierarchy, Higher and each parent/child guidance/example exactly once", () => {
    const output = curriculumSlice(slice());
    expect(output).toContain(
      "## Number\n\n### Fractions\n\nPupils should be taught\n\n#### Key stage 2",
    );
    expect(output).toContain("- **Higher:** calculate $\\frac{1}{2}$");
    expect(output).toContain("  - **Higher:** add $x^2$");
    let previous = -1;
    for (const point of [
      "First point",
      "Second point  \n  >   Second line",
      "Example A",
      "Example B",
      "Child guidance",
      "Child example",
    ]) {
      expect(output.split(point)).toHaveLength(2);
      expect(output.indexOf(point)).toBeGreaterThan(previous);
      previous = output.indexOf(point);
    }
  });

  it("shows the shared stem once and omits separate connectors from parent and child phrases", () => {
    const data = slice({
      contentdescriptors: [
        { ...parent, name: "calculate fractions", connector: "to" },
      ],
      subcontentdescriptors: [
        { ...child, name: "add fractions", connector: "and" },
      ],
    });
    data.subStrands[0]!.statement = "Pupils should be taught to:";
    const output = curriculumSlice(data);
    expect(output.match(/Pupils should be taught to:/g)).toHaveLength(1);
    expect(output).toContain("- **Higher:** calculate fractions");
    expect(output).toContain("  - **Higher:** add fractions");
    expect(output).not.toContain("to calculate fractions");
    expect(output).not.toContain("and add fractions");
  });

  it("omits empty non-statutory sections without inventing content", () => {
    const output = curriculumSlice(
      slice({
        contentdescriptors: [
          { ...parent, examples: [], supporting_guidance: [" "] },
        ],
        subcontentdescriptors: [],
      }),
    );
    expect(output).not.toContain("Non-statutory");
  });

  it("preserves multiline TeX after removing Markdown list indentation", () => {
    const tex = "$$\\begin{aligned}a&=b\\\\\nc&=d\\end{aligned}$$";
    const output = curriculumSlice(
      slice({
        contentdescriptors: [
          { ...parent, supporting_guidance: [`Use ${tex} to explain.`] },
        ],
        subcontentdescriptors: [],
      }),
    );
    expect(output.replace(/^ +/gm, "")).toContain(tex.slice(2, -2));
    const subject = slice().subSubject;
    subject.aims = [`Explain ${tex}`];
    expect(
      subjectOverview({ subsubject: subject } as SubjectTree).replace(
        /^ +/gm,
        "",
      ),
    ).toContain(tex.slice(2, -2));
  });

  it("labels choice-set children as non-statutory content choices with guidance", () => {
    const choiceSet = curriculumSlice(
      slice({ contentdescriptors: [{ ...parent, type: "choice-set" }] }),
    );
    expect(choiceSet).toContain("**Non-statutory content choices**");
    expect(choiceSet).toContain(
      "The non\\-statutory guidance illustrates the type of content",
    );
    expect(choiceSet).toContain(
      "In determining what and how much content to teach",
    );

    const data = slice();
    data.subSubject.slug = "history";
    const standard = curriculumSlice(data);
    expect(standard).not.toContain("Non-statutory content choices");
    expect(standard).not.toContain("The non\\-statutory guidance illustrates");
    expect(standard).toContain("  - **Higher:** add $x^2$");
  });

  it("preserves vocabulary language positions, empty translations, accents and examples", () => {
    const output = curriculumSlice(
      slice({
        contentdescriptors: [{ ...parent, type: "word-list" }],
        subcontentdescriptors: [
          {
            ...child,
            name: "child",
            supporting_guidance: ["enfant", "", "Kind"],
            examples: "Used in a sentence",
          },
        ],
      }),
    );
    expect(output).toContain("**English statutory words**");
    expect(output).toContain(
      "| English statutory word | French | Spanish | German |\n  | --- | --- | --- | --- |",
    );
    expect(output).toContain(
      "French, Spanish and German vocabulary is non-statutory.",
    );
    expect(output).toContain(
      "| **Higher:** child<br> **Non-statutory examples:** Used in a sentence | enfant | — | Kind |",
    );
    expect(output).toContain("Used in a sentence");
  });

  it("keeps legacy vocabulary guidance in the French column and preserves extra entries", () => {
    const output = curriculumSlice(
      slice({
        contentdescriptors: [{ ...parent, type: "word-list" }],
        subcontentdescriptors: [
          {
            ...child,
            name: "hello",
            type: "word",
            supporting_guidance: "bonjour",
            examples: null,
          },
          {
            ...child,
            _id: "extra",
            name: "child",
            type: "word",
            supporting_guidance: ["enfant", "", "Kind", "Extra translation"],
            examples: null,
          },
        ],
      }),
    );
    expect(output).toContain("| hello | bonjour | — | — |");
    expect(output).toContain(
      "**Additional non-statutory vocabulary (language 4):** Extra translation | enfant | — | Kind |",
    );
  });

  it("keeps vocabulary rows ordered and cell pipes, newlines, accents and examples intact", () => {
    const output = curriculumSlice(
      slice({
        contentdescriptors: [{ ...parent, type: "word-list" }],
        subcontentdescriptors: [
          {
            ...child,
            name: "child | young",
            type: "word",
            supporting_guidance: ["enfant\njeune", "niño|niña", "Kind"],
            examples: ["First example", "Second\nline"],
          },
          {
            ...child,
            _id: "second",
            name: "neighbour",
            type: "word",
            supporting_guidance: ["voisin", "vecino", "Nachbar"],
            examples: null,
          },
        ],
      }),
    );
    expect(output).toContain(
      "| child \\| young<br> **Non-statutory examples:** First example<br> Second<br> line | enfant<br> jeune | niño\\|niña | Kind |",
    );
    expect(output.indexOf("child \\| young")).toBeLessThan(
      output.indexOf("| neighbour |"),
    );
    expect(output.match(/\| English statutory word/g)).toHaveLength(1);
  });

  it("preserves vocabulary multiline maths through the list fallback", () => {
    const tex = "$$\\begin{aligned}a&=b\\\\\nc&=d\\end{aligned}$$";
    const output = curriculumSlice(
      slice({
        contentdescriptors: [{ ...parent, type: "word-list" }],
        subcontentdescriptors: [{ ...child, supporting_guidance: [tex] }],
      }),
    );
    expect(output.replace(/^ +/gm, "")).toContain(tex.slice(2, -2));
    expect(output).not.toContain("| English statutory word");
  });

  it("separates phoneme, description, graphemes and examples without flattening cells", () => {
    const output = curriculumSlice(
      slice({
        contentdescriptors: [
          {
            ...parent,
            type: "phoneme",
            name: "/i/\nA close vowel",
            languageVariants: [
              {
                language: "french",
                graphemes: "i, î, y",
                examples: ["ici", "île", "il y a"],
              },
            ],
          },
        ],
        subcontentdescriptors: [],
      }),
    );
    expect(output).toContain(
      "##### Statutory sounds/phonemes\n\n| Sound/phoneme (statutory) | French | Spanish | German |",
    );
    expect(output).toContain(
      "**Non-statutory phoneme description:** A close vowel",
    );
    expect(output).toContain(
      "**Graphemes:** i, î, y<br> **Non-statutory examples:** ici<br> île<br> il y a | — | — |",
    );
    expect(output).toContain("**Non-statutory guidance:** First point");
    expect(output).toContain("Pupils should be taught");
  });

  it("renders one table per phoneme group with one row per sound and stable language columns", () => {
    const output = curriculumSlice(
      slice({
        contentdescriptors: [
          {
            ...parent,
            _id: "i",
            type: "phoneme",
            name: "/i/\nShort vowel",
            languageVariants: [
              { language: "french", graphemes: "i", examples: "ici" },
            ],
          },
          {
            ...parent,
            _id: "long-i",
            type: "phoneme",
            name: "/i:/\nLong vowel",
            languageVariants: [
              { language: "german", graphemes: "ie", examples: "Liebe" },
            ],
          },
        ],
        subcontentdescriptors: [],
      }),
    );
    expect(output.match(/^\| Sound\/phoneme/gm)).toHaveLength(1);
    expect(output.match(/^\| \//gm)).toHaveLength(2);
    expect(output).toContain(
      "**Graphemes:** i<br> **Non-statutory examples:** ici | — | — |",
    );
    expect(output).toContain(
      "| — | — | **Graphemes:** ie<br> **Non-statutory examples:** Liebe |",
    );
  });

  it("keeps pipes, line breaks, examples and inline maths inside their table cells", () => {
    const output = curriculumSlice(
      slice({
        contentdescriptors: [
          {
            ...parent,
            type: "phoneme",
            name: "/x/\nDescription\nSecond line",
            languageVariants: [
              {
                language: "french",
                graphemes: "a | b\nc",
                examples: ["one|two", "three\nfour", "$$\\|x\\|$$"],
              },
            ],
          },
        ],
        subcontentdescriptors: [],
      }),
    );
    expect(output.match(/^\| \//gm)).toHaveLength(1);
    expect(output).toContain("Description<br> Second line");
    expect(output).toContain("**Graphemes:** a \\| b<br> c");
    expect(output).toContain("one\\|two<br> three<br> four");
    expect(output).toContain("$\\\\|x\\\\|$");
  });

  it("keeps multiline maths in the list fallback instead of changing TeX to table line breaks", () => {
    const tex = "$$\\begin{aligned}a&=b\\\\\nc&=d\\end{aligned}$$";
    const output = curriculumSlice(
      slice({
        contentdescriptors: [
          {
            ...parent,
            type: "phoneme",
            name: `/x/\nExplain ${tex}`,
            languageVariants: [],
          },
        ],
        subcontentdescriptors: [],
      }),
    );
    expect(output).toContain("- **Sound/phoneme:** /x/");
    expect(output.replace(/^ +/gm, "")).toContain(tex.slice(2, -2));
    expect(output).not.toContain("| Sound/phoneme");
  });

  it("keeps whole-key-stage context when a science view is labelled by year", () => {
    const output = curriculumSlice(slice(), "year4");
    expect(output).toContain("#### Key stage 2");
    expect(output).toContain(
      "This content applies to the whole of Key stage 2.",
    );
  });

  it("keeps glossary example headings on separate lines", () => {
    expect(
      glossaryMarkdown([
        {
          name: "noun",
          description: "A naming word",
          examples: ["cat", "dog"],
          subjectId: "subject",
        },
      ]),
    ).toBe(
      "## noun\n\nA naming word\n\n**Non-statutory examples**\n\n- cat\n\n- dog",
    );
  });

  it("puts tools and datasets before subject practices, as on the web", () => {
    const subject = slice().subSubject;
    subject.slug = "mathematics";
    subject.tools_and_datasets = "Calculators";
    subject.subject_practices = {
      title: "Practices",
      practices: [{ name: "Reasoning", statements: ["Explain"] }],
    };
    const output = subjectOverview({ subsubject: subject } as SubjectTree);
    const tools = output.indexOf("## Technological tools and data sets");
    expect(tools).toBeGreaterThan(-1);
    expect(output.indexOf("## Practices")).toBeGreaterThan(tools);
  });

  it("keeps multiple subject practice statements as bullets", () => {
    const subject = slice().subSubject;
    subject.subject_practices = {
      title: "Practices",
      practices: [{ name: "Reasoning", statements: ["Explain", "Justify"] }],
    };
    const output = subjectOverview({ subsubject: subject } as SubjectTree);
    expect(output).toContain("### Reasoning\n\n- Explain\n\n- Justify");
  });

  it("uses a paragraph for a single subject practice, including notes", () => {
    const subject = slice().subSubject;
    subject.subject_practices = {
      title: "Practices",
      intro: "Introduction",
      practices: [{ name: "Reasoning", statements: ["Explain $$x^2$$"] }],
      notes: "Practice notes",
    };
    const output = subjectOverview({ subsubject: subject } as SubjectTree);
    expect(output).toContain(
      "## Practices\n\nIntroduction\n\n### Reasoning\n\nExplain $x^2$\n\nPractice notes",
    );
  });

  it("leaves out the aims lead-in for RSHE, which isn't national curriculum", () => {
    const subject = slice().subSubject;
    subject.slug = "relationships-sex-and-health-education";
    subject.aims = ["First aim"];
    const output = subjectOverview({ subsubject: subject } as SubjectTree);
    expect(output).toContain("## Aims\n\n- First aim");
    expect(output).not.toContain("The national curriculum for");
  });
});
