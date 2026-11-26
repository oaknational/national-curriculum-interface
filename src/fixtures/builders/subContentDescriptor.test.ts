import { describe, expect, test } from "vitest";

import { fixtureSubContentDescriptor } from "./subContentDescriptor";

import { generateId } from "@/utils/fixture";

describe("fixtures/subContentDescriptor", () => {
  test("builds a sub-content descriptor with generated defaults", () => {
    const contentDescriptorId = generateId(
      "some-content-descriptor",
      "content-descriptor",
    );

    expect(
      fixtureSubContentDescriptor(
        { slug: "some-test" },
        { contentDescriptorSlug: "some-content-descriptor" },
      ),
    ).toEqual({
      _id: generateId("some-test", "sub-content-descriptor"),
      _contentDescriptorId: contentDescriptorId,
      slug: "some-test",
      name: "Some test",
      type: "sub-content-descriptor",
      supporting_guidance: "",
      examples: "",
    });
  });

  test("allows partial data to override generated values", () => {
    expect(
      fixtureSubContentDescriptor(
        {
          _id: "custom-id",
          _contentDescriptorId: "custom-content-descriptor-id",
          slug: "custom-sub-content",
          name: "Custom sub-content",
          type: "higher",
          supporting_guidance: "Non-statutory guidance note.",
          examples: "Non-statutory example note.",
        },
        { contentDescriptorSlug: "ignored-content-descriptor" },
      ),
    ).toEqual({
      _id: "custom-id",
      _contentDescriptorId: "custom-content-descriptor-id",
      slug: "custom-sub-content",
      name: "Custom sub-content",
      type: "higher",
      supporting_guidance: "Non-statutory guidance note.",
      examples: "Non-statutory example note.",
    });
  });

  // A word-list lemma carries its translations as a repeatable supporting guidance,
  // ordered French, Spanish, German.
  test("passes a vocabulary list through", () => {
    const lemma = fixtureSubContentDescriptor(
      {
        slug: "good-night",
        name: "Good night!",
        supporting_guidance: [
          "Bonne nuit",
          "¡Buenas noches!",
          "Guten Abend!/Gute Nacht!",
        ],
      },
      { contentDescriptorSlug: "greetings-and-social-communication.ks2" },
    );

    expect(lemma.supporting_guidance).toEqual([
      "Bonne nuit",
      "¡Buenas noches!",
      "Guten Abend!/Gute Nacht!",
    ]);
  });
});
