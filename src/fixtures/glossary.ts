import type { Glossary, SubSubject } from "@/schemas";

type MockGlossaryTerm = Omit<Glossary, "subjectId">;

/**
 * Synthetic glossary entries for the mock backend and tests.
 * Familiar term labels exercise matching; their descriptions are display examples.
 * Some definitions use other terms so nested glossary links can be exercised.
 * Examples are only authored for English.
 */
export const MOCK_GLOSSARY_BY_SUBSUBJECT_SLUG: Record<
  string,
  MockGlossaryTerm[]
> = {
  english: [
    {
      name: "Vocabulary",
      description:
        "Synthetic glossary entry for Vocabulary. The reference to clause demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [
        "Sample 1 for the Vocabulary glossary entry, created to demonstrate the examples display.",
      ],
    },
    {
      name: "Clause",
      description:
        "Synthetic glossary entry for Clause. The reference to verb demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [
        "Sample 1 for the Clause glossary entry, created to demonstrate the examples display.",
        "Sample 2 for the Clause glossary entry, created to demonstrate the examples display.",
      ],
    },
    {
      name: "Noun",
      description:
        "Synthetic glossary entry for Noun. The reference to clause demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [
        "Sample 1 for the Noun glossary entry, created to demonstrate the examples display.",
      ],
    },
    {
      name: "Noun phrase",
      description:
        "Synthetic glossary entry for Noun phrase. The reference to noun demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [
        "Sample 1 for the Noun phrase glossary entry, created to demonstrate the examples display.",
        "Sample 2 for the Noun phrase glossary entry, created to demonstrate the examples display.",
      ],
    },
    {
      name: "Verb",
      description:
        "Synthetic glossary entry for Verb. The reference to clause demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [
        "Sample 1 for the Verb glossary entry, created to demonstrate the examples display.",
        "Sample 2 for the Verb glossary entry, created to demonstrate the examples display.",
      ],
    },
    {
      name: "Adjective",
      description:
        "Synthetic glossary entry for Adjective. The reference to noun demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [
        "Sample 1 for the Adjective glossary entry, created to demonstrate the examples display.",
        "Sample 2 for the Adjective glossary entry, created to demonstrate the examples display.",
      ],
    },
    {
      name: "Adverb",
      description:
        "Synthetic glossary entry for Adverb. The reference to verb demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [
        "Sample 1 for the Adverb glossary entry, created to demonstrate the examples display.",
        "Sample 2 for the Adverb glossary entry, created to demonstrate the examples display.",
      ],
    },
    {
      name: "Pronoun",
      description:
        "Synthetic glossary entry for Pronoun. The reference to noun phrase demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [
        "Sample 1 for the Pronoun glossary entry, created to demonstrate the examples display.",
      ],
    },
    {
      name: "Conjunction",
      description:
        "Synthetic glossary entry for Conjunction. The reference to clause demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [
        "Sample 1 for the Conjunction glossary entry, created to demonstrate the examples display.",
      ],
    },
    {
      name: "Punctuation",
      description:
        "Synthetic glossary entry for Punctuation. The reference to apostrophe demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [
        "Sample 1 for the Punctuation glossary entry, created to demonstrate the examples display.",
      ],
    },
    {
      name: "Apostrophe",
      description:
        "Synthetic glossary entry for Apostrophe. The reference to punctuation demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [
        "Sample 1 for the Apostrophe glossary entry, created to demonstrate the examples display.",
        "Sample 2 for the Apostrophe glossary entry, created to demonstrate the examples display.",
      ],
    },
    {
      name: "Prefix",
      description:
        "Synthetic glossary entry for Prefix. The reference to suffix demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [
        "Sample 1 for the Prefix glossary entry, created to demonstrate the examples display.",
        "Sample 2 for the Prefix glossary entry, created to demonstrate the examples display.",
      ],
    },
    {
      name: "Suffix",
      description:
        "Synthetic glossary entry for Suffix. The reference to prefix demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [
        "Sample 1 for the Suffix glossary entry, created to demonstrate the examples display.",
        "Sample 2 for the Suffix glossary entry, created to demonstrate the examples display.",
      ],
    },
    {
      name: "Phoneme",
      description:
        "Synthetic glossary entry for Phoneme. The reference to grapheme demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [
        "Sample 1 for the Phoneme glossary entry, created to demonstrate the examples display.",
      ],
    },
    {
      name: "Grapheme",
      description:
        "Synthetic glossary entry for Grapheme. The reference to phoneme demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [
        "Sample 1 for the Grapheme glossary entry, created to demonstrate the examples display.",
        "Sample 2 for the Grapheme glossary entry, created to demonstrate the examples display.",
      ],
    },
    {
      name: "Syllable",
      description:
        "Synthetic glossary entry for Syllable. The reference to phoneme demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [
        "Sample 1 for the Syllable glossary entry, created to demonstrate the examples display.",
      ],
    },
    {
      name: "Decode",
      description:
        "Synthetic glossary entry for Decode. The reference to grapheme demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [],
    },
    {
      name: "Fluency",
      description:
        "Synthetic glossary entry for Fluency. The reference to vocabulary demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [],
    },
  ],
  music: [
    {
      name: "Pitch",
      description:
        "Synthetic glossary entry for Pitch. The reference to rhythm demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [],
    },
    {
      name: "Notation",
      description:
        "Synthetic glossary entry for Notation. The reference to pitch demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [],
    },
    {
      name: "Rhythm",
      description:
        "Synthetic glossary entry for Rhythm. The reference to pulse demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [],
    },
    {
      name: "Pulse",
      description:
        "Synthetic glossary entry for Pulse. The reference to tempo demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [],
    },
    {
      name: "Tempo",
      description:
        "Synthetic glossary entry for Tempo. The reference to pulse demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [],
    },
    {
      name: "Dynamics",
      description:
        "Synthetic glossary entry for Dynamics. The reference to timbre demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [],
    },
    {
      name: "Timbre",
      description:
        "Synthetic glossary entry for Timbre. The reference to pitch demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [],
    },
    {
      name: "Improvise",
      description:
        "Synthetic glossary entry for Improvise. The reference to rhythm demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [],
    },
  ],
  "art-and-design": [
    {
      name: "Texture",
      description:
        "Synthetic glossary entry for Texture. The reference to colour demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [],
    },
    {
      name: "Colour",
      description:
        "Synthetic glossary entry for Colour. The reference to pattern demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [],
    },
    {
      name: "Sculpture",
      description:
        "Synthetic glossary entry for Sculpture. The reference to texture demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [],
    },
    {
      name: "Pattern",
      description:
        "Synthetic glossary entry for Pattern. The reference to collage demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [],
    },
    {
      name: "Collage",
      description:
        "Synthetic glossary entry for Collage. The reference to colour demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [],
    },
  ],
  computing: [
    {
      name: "Algorithm",
      description:
        "Synthetic glossary entry for Algorithm. The reference to program demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [],
    },
    {
      name: "Program",
      description:
        "Synthetic glossary entry for Program. The reference to algorithm demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [],
    },
    {
      name: "Debug",
      description:
        "Synthetic glossary entry for Debug. The reference to program demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [],
    },
    {
      name: "Sequence",
      description:
        "Synthetic glossary entry for Sequence. The reference to selection demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [],
    },
    {
      name: "Selection",
      description:
        "Synthetic glossary entry for Selection. The reference to sequence demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [],
    },
    {
      name: "Data",
      description:
        "Synthetic glossary entry for Data. The reference to program demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [],
    },
    {
      name: "Logical reasoning",
      description:
        "Synthetic glossary entry for Logical reasoning. The reference to algorithm demonstrates a link to another entry; this is not a curriculum definition.",
      examples: [],
    },
  ],
};

/** Attach the mock terms to whichever of these sub-subjects have any. */
export function buildMockGlossary(
  subsubjects: Pick<SubSubject, "_id" | "slug">[],
): Glossary[] {
  return subsubjects.flatMap((subsubject) =>
    (MOCK_GLOSSARY_BY_SUBSUBJECT_SLUG[subsubject.slug] ?? []).map((term) => ({
      ...term,
      subjectId: subsubject._id,
    })),
  );
}
