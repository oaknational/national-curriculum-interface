import { describe, expect, test } from "vitest";

import { fixtureContentDescriptor } from "./contentDescriptor";

import { generateId } from "@/utils/fixture";

describe("fixtures/contentDescriptor", () => {
  test("builds a content descriptor with generated defaults", () => {
    const subStrandId = generateId("some-sub-strand", "sub-strand");

    expect(
      fixtureContentDescriptor(
        { slug: "some-test" },
        { subStrandSlug: "some-sub-strand" },
      ),
    ).toEqual({
      _id: generateId("some-test", "content-descriptor"),
      _subStrandId: subStrandId,
      slug: "some-test",
      name: "Some test",
      type: "content-descriptor",
      keystage: "ks1",
      supporting_guidance: "",
      examples: "",
      subcontentdescriptors: [],
    });
  });

  test("allows partial data to override generated values", () => {
    expect(
      fixtureContentDescriptor(
        {
          _id: "custom-id",
          _subStrandId: "custom-sub-strand-id",
          slug: "custom-content",
          name: "Custom content",
          type: "higher",
          keystage: "ks2",
          yeargroup: "year4",
          supporting_guidance: "Use practical examples",
          examples: "Convert 4,700 to standard form",
          subcontentdescriptors: [{ _ref: "sub-content-1" }],
        },
        { subStrandSlug: "ignored-sub-strand" },
      ),
    ).toEqual({
      _id: "custom-id",
      _subStrandId: "custom-sub-strand-id",
      slug: "custom-content",
      name: "Custom content",
      type: "higher",
      keystage: "ks2",
      yeargroup: "year4",
      supporting_guidance: "Use practical examples",
      examples: "Convert 4,700 to standard form",
      subcontentdescriptors: [{ _ref: "sub-content-1" }],
    });
  });
});
