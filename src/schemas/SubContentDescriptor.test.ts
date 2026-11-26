import { describe, expect, test } from "vitest";

import { SubContentDescriptorSchema } from "./SubContentDescriptor";

import { store } from "@/fixtures/basic";

describe("SubContentDescriptor", () => {
  test("validates subcontentdescriptor mock data", () => {
    for (const subcontentdescriptor of store.subcontentdescriptor) {
      const result = SubContentDescriptorSchema.safeParse(subcontentdescriptor);
      if (!result.success) {
        console.error(result.error);
      }
      expect(result.success).toBe(true);
    }
  });
});

// A lemma sub-content descriptor under a `word-list` content descriptor: no status, and
// its vocabulary list carried on `supporting_guidance` - one entry per language, ordered
// French, Spanish, German.
const wordListLemma = {
  _id: "001b86c1-60b7-4702-b065-b106c554acdf",
  _contentDescriptorId: "6f944eee-0a83-416f-b9f9-6bb6c878a9c3",
  slug: "good-night",
  name: "Good night!",
  connector: "to",
  type: "sub-content-descriptor",
  supporting_guidance: [
    "Bonne nuit",
    "¡Buenas noches!",
    "Guten Abend!/Gute Nacht!",
  ],
};

describe("SubContentDescriptor vocabulary lists", () => {
  test("accepts a lemma with all three translations", () => {
    const result = SubContentDescriptorSchema.safeParse(wordListLemma);

    expect(result.success).toBe(true);
    expect(result.data?.supporting_guidance).toEqual([
      "Bonne nuit",
      "¡Buenas noches!",
      "Guten Abend!/Gute Nacht!",
    ]);
  });

  test("accepts a sub-content descriptor with no vocabulary list", () => {
    const { supporting_guidance, ...withoutList } = wordListLemma;
    void supporting_guidance;

    const result = SubContentDescriptorSchema.safeParse(withoutList);

    expect(result.success).toBe(true);
    expect(result.data?.supporting_guidance).toBeUndefined();
  });

  // The English list is the statutory base, so a lemma may be translated into some
  // languages but not others. Position identifies the language, so a gap is a blank
  // entry; the table renders it as a dash.
  test("accepts a lemma translated into only some languages", () => {
    const result = SubContentDescriptorSchema.safeParse({
      ...wordListLemma,
      supporting_guidance: ["Bonne nuit", "", "Guten Abend!/Gute Nacht!"],
    });

    expect(result.success).toBe(true);
    expect(result.data?.supporting_guidance).toEqual([
      "Bonne nuit",
      "",
      "Guten Abend!/Gute Nacht!",
    ]);
  });

  test("rejects a vocabulary list holding a non-string", () => {
    const result = SubContentDescriptorSchema.safeParse({
      ...wordListLemma,
      supporting_guidance: [["Bonne nuit"]],
    });

    expect(result.success).toBe(false);
  });
});
