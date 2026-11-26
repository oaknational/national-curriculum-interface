import { describe, expect, test } from "vitest";

import {
  createGlossaryIndex,
  enrichDescriptorTextWithGlossary,
  getGlossaryPageUrl,
  glossaryKey,
  glossaryTermId,
  glossaryTermIds,
  hasGlossaryPage,
  SUBJECTS_WITH_GLOSSARY_PAGE,
  type GlossaryIndex,
} from "./glossary";
import { parseStem } from "./stem";

import { glossaryPageCopy } from "@/config/cms";
import type { Glossary } from "@/schemas";

function term(name: string): Glossary {
  return {
    name,
    description: `${name} definition`,
    examples: [],
    subjectId: "1",
  };
}

function indexOf(...names: string[]) {
  return createGlossaryIndex(names.map(term)) as GlossaryIndex;
}

function enrich(text: string, index: GlossaryIndex, excludeTerm?: string) {
  return enrichDescriptorTextWithGlossary(parseStem(text), index, excludeTerm);
}

describe("glossaryKey", () => {
  test("ignores case and collapses spacing", () => {
    expect(glossaryKey("  Noun   Phrase ")).toBe("noun phrase");
  });
});

describe("createGlossaryIndex", () => {
  test("returns null for an empty glossary", () => {
    expect(createGlossaryIndex([])).toBeNull();
    expect(createGlossaryIndex([term("  ")])).toBeNull();
  });
});

describe("enrichDescriptorTextWithGlossary", () => {
  test("splits a term out of the text, keeping the text's own casing", () => {
    expect(enrich("Identify the Noun in a sentence", indexOf("noun"))).toEqual([
      [
        { type: "text", value: "Identify the " },
        { type: "glossary", text: "Noun", term: "noun" },
        { type: "text", value: " in a sentence" },
      ],
    ]);
  });

  test("links every occurrence", () => {
    const [line] = enrich("verb, verb and verb", indexOf("Verb"));
    expect(line!.filter((segment) => segment.type === "glossary")).toHaveLength(
      3,
    );
  });

  test("only matches whole words", () => {
    expect(enrich("pronouns and a pronoun", indexOf("noun"))).toEqual([
      [{ type: "text", value: "pronouns and a pronoun" }],
    ]);
  });

  test("matches at punctuation boundaries", () => {
    const [line] = enrich("(noun), noun's and noun.", indexOf("noun"));
    expect(line!.filter((segment) => segment.type === "glossary")).toHaveLength(
      3,
    );
  });

  test("prefers the longest term", () => {
    expect(
      enrich("expand a noun phrase or a noun", indexOf("noun", "noun phrase")),
    ).toEqual([
      [
        { type: "text", value: "expand a " },
        { type: "glossary", text: "noun phrase", term: "noun phrase" },
        { type: "text", value: " or a " },
        { type: "glossary", text: "noun", term: "noun" },
      ],
    ]);
  });

  test("matches multi-word terms across any spacing", () => {
    const [line] = enrich("a noun  phrase", indexOf("noun phrase"));
    expect(line).toContainEqual({
      type: "glossary",
      text: "noun  phrase",
      term: "noun phrase",
    });
  });

  test("escapes terms that contain regex characters", () => {
    const [line] = enrich("use C++ (or c++) and C", indexOf("C++"));
    expect(line!.filter((segment) => segment.type === "glossary")).toHaveLength(
      2,
    );
  });

  test("skips the excluded term, whatever its case", () => {
    expect(enrich("A noun names a noun", indexOf("Noun"), "NOUN")).toEqual([
      [{ type: "text", value: "A noun names a noun" }],
    ]);
  });

  test("leaves maths and links alone", () => {
    const [line] = enrich(
      'a <a href="/noun">noun</a> and $$noun$$ but noun',
      indexOf("noun"),
    );
    expect(line).toEqual([
      { type: "text", value: "a " },
      { type: "link", href: "/noun", text: "noun" },
      { type: "text", value: " and " },
      { type: "math", value: "$$noun$$" },
      { type: "text", value: " but " },
      { type: "glossary", text: "noun", term: "noun" },
    ]);
  });

  test("handles every line", () => {
    const lines = enrich("a verb\nanother verb", indexOf("verb"));
    expect(lines).toHaveLength(2);
    for (const line of lines) {
      expect(line.at(-1)).toEqual({
        type: "glossary",
        text: "verb",
        term: "verb",
      });
    }
  });

  test("returns text without terms unchanged", () => {
    const text = "Nothing to see here\nor here";
    expect(enrich(text, indexOf("noun"))).toEqual(parseStem(text));
  });
});

describe("glossaryTermId", () => {
  test("slugs the term's name", () => {
    expect(glossaryTermId("Noun phrase")).toBe("glossary-noun-phrase");
    expect(glossaryTermId("C++ (language)")).toBe("glossary-c-language");
  });
});

describe("glossaryTermIds", () => {
  test("keeps ids unique when names slug alike", () => {
    expect(glossaryTermIds(["C", "C++"])).toEqual([
      "glossary-c",
      "glossary-c-2",
    ]);
  });

  test("avoids ids already on the page", () => {
    expect(glossaryTermIds(["Terms"], ["glossary-terms"])).toEqual([
      "glossary-terms-2",
    ]);
  });
});

describe("hasGlossaryPage", () => {
  test("only listed sub-subjects with terms have a page", () => {
    expect(hasGlossaryPage("english", [term("noun")])).toBe(true);
    expect(hasGlossaryPage("english", [])).toBe(false);
    expect(hasGlossaryPage("music", [term("pitch")])).toBe(false);
  });

  test.each(SUBJECTS_WITH_GLOSSARY_PAGE)(
    "%s has its own glossary page copy",
    (subjectSlug) => {
      expect(glossaryPageCopy(subjectSlug)).toBeDefined();
    },
  );
});

describe("getGlossaryPageUrl", () => {
  test("links English to its glossary page", () => {
    expect(getGlossaryPageUrl("english", [term("noun")])).toBe(
      "/subjects/english/glossary",
    );
  });

  test("gives no page to English without terms", () => {
    expect(getGlossaryPageUrl("english", [])).toBeUndefined();
  });

  test("gives no page to other sub-subjects", () => {
    expect(getGlossaryPageUrl("music", [term("pitch")])).toBeUndefined();
  });
});
