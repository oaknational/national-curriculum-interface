import { describe, expect, test } from "vitest";

import {
  buildMockGlossary,
  MOCK_GLOSSARY_BY_SUBSUBJECT_SLUG,
} from "./glossary";

describe("fixtures/glossary", () => {
  test("attaches each sub-subject's terms by id", () => {
    const glossary = buildMockGlossary([
      { _id: "english-id", slug: "english" },
      { _id: "music-id", slug: "music" },
      { _id: "history-id", slug: "history" },
    ]);

    expect(glossary.filter((t) => t.subjectId === "english-id")).toHaveLength(
      MOCK_GLOSSARY_BY_SUBSUBJECT_SLUG.english!.length,
    );
    expect(glossary.filter((t) => t.subjectId === "music-id")).toHaveLength(
      MOCK_GLOSSARY_BY_SUBSUBJECT_SLUG.music!.length,
    );
    expect(glossary.some((t) => t.subjectId === "history-id")).toBe(false);
  });

  test("only English has examples", () => {
    for (const [slug, terms] of Object.entries(
      MOCK_GLOSSARY_BY_SUBSUBJECT_SLUG,
    )) {
      if (slug === "english") continue;
      expect(terms.every((term) => term.examples.length === 0)).toBe(true);
    }
  });
});
