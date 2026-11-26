import { describe, expect, test } from "vitest";

import { fixtureSubStrand } from "./subStrand";

import { generateId } from "@/utils/fixture";

describe("fixtures/subStrand", () => {
  test("builds a sub-strand with generated defaults", () => {
    const strandId = generateId("some-strand", "strand");

    expect(
      fixtureSubStrand({ slug: "some-test" }, { strandSlug: "some-strand" }),
    ).toEqual({
      _id: generateId("some-test", "sub-strand"),
      _strandId: strandId,
      slug: "some-test",
      name: "Some test",
      description: "Sub strand description",
      progression_ks1: "",
      progression_ks2: "",
      progression_ks3: "",
      progression_ks4: "",
      contentdescriptors: [],
      duplicatesStrand: false,
      deliverySubjectIds: [],
      deliverySubjectSlugs: [],
      strandDeliverySubjectSlugs: [],
    });
  });

  test("resolves delivery subject slugs to sub-subject ids", () => {
    const biologyId = generateId("biology", "sub-subject");
    const chemistryId = generateId("chemistry", "sub-subject");

    expect(
      fixtureSubStrand(
        { slug: "shared-sub-strand" },
        {
          strandSlug: "some-strand",
          deliverySubjectSlugs: ["biology", "chemistry"],
        },
      ),
    ).toMatchObject({
      deliverySubjectIds: [biologyId, chemistryId],
      deliverySubjectSlugs: ["biology", "chemistry"],
      strandDeliverySubjectSlugs: ["biology", "chemistry"],
    });
  });

  test("allows partial data to override generated values", () => {
    expect(
      fixtureSubStrand(
        {
          _id: "custom-id",
          _strandId: "custom-strand-id",
          slug: "custom-sub-strand",
          name: "Custom sub-strand",
          description: "A custom description.",
          progression_ks1: "KS1 progression note.",
          progression_ks2: "KS2 progression note.",
          progression_ks3: "KS3 progression note.",
          progression_ks4: "KS4 progression note.",
          contentdescriptors: [{ _ref: "content-descriptor-1" }],
          deliverySubjectIds: ["custom-subject-id"],
          deliverySubjectSlugs: ["biology"],
          strandDeliverySubjectSlugs: ["biology", "chemistry"],
        },
        { strandSlug: "ignored-strand" },
      ),
    ).toEqual({
      _id: "custom-id",
      _strandId: "custom-strand-id",
      slug: "custom-sub-strand",
      name: "Custom sub-strand",
      description: "A custom description.",
      progression_ks1: "KS1 progression note.",
      progression_ks2: "KS2 progression note.",
      progression_ks3: "KS3 progression note.",
      progression_ks4: "KS4 progression note.",
      contentdescriptors: [{ _ref: "content-descriptor-1" }],
      duplicatesStrand: false,
      deliverySubjectIds: ["custom-subject-id"],
      deliverySubjectSlugs: ["biology"],
      strandDeliverySubjectSlugs: ["biology", "chemistry"],
    });
  });
});
