import { describe, expect, test } from "vitest";

import { ContentDescriptorSchema } from "./ContentDescriptor";

import { store } from "@/fixtures/basic";

describe("ContentDescriptorSchema", () => {
  test("validates content descriptor mock data", () => {
    for (const contentDescriptor of store.contentdescriptor) {
      const result = ContentDescriptorSchema.safeParse(contentDescriptor);
      if (!result.success) {
        console.error(result.error);
      }
      expect(result.success).toBe(true);
    }
  });
});

describe("ContentDescriptor word lists", () => {
  const wordList = {
    _id: "6f944eee-0a83-416f-b9f9-6bb6c878a9c3",
    _subStrandId: "9666fe58-eb0f-4fc3-a16a-4d1284a85342",
    slug: "greetings-and-social-communication",
    name: "Greetings and Social Communication",
    type: "word-list",
    keystage: "ks2",
    connector: "to",
  };

  test("accepts a word-list content descriptor", () => {
    const result = ContentDescriptorSchema.safeParse(wordList);

    expect(result.success).toBe(true);
    expect(result.data?.type).toBe("word-list");
  });
});

describe("ContentDescriptor phonemes", () => {
  const phoneme = {
    _id: "fd572256-e11a-4665-b213-a692ef4dc88f",
    _subStrandId: "8fc60ce3-7c1f-4fe2-bb84-b62d5a49cccf",
    slug: "i-close-front-unrounded-vowel",
    name: "/i/\nSynthetic phonics row 1. The cells contain invented display values, not pronunciation guidance.",
    type: "phoneme",
    keystage: "ks2&ks3",
    languageVariants: [
      {
        language: "french",
        graphemes: "i, î, y",
        examples: "demo-french-1a, demo-french-1b",
      },
      // examples shares the descriptor `examples` type, so a list is valid too.
      { language: "spanish", graphemes: "i, í, y", examples: ["idea", "isla"] },
      { language: "german", graphemes: "not used in German" },
    ],
  };

  test("accepts a KS2-3 phoneme carrying language variants", () => {
    const result = ContentDescriptorSchema.safeParse(phoneme);

    expect(result.success).toBe(true);
    expect(result.data?.languageVariants).toHaveLength(3);
  });

  test("rejects a language other than French, Spanish or German", () => {
    const result = ContentDescriptorSchema.safeParse({
      ...phoneme,
      languageVariants: [{ language: "italian", graphemes: "i" }],
    });

    expect(result.success).toBe(false);
  });
});
