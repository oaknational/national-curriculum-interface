import { describe, expect, test } from "vitest";

import { fixtureStrand } from "./strand";

import { generateId } from "@/utils/fixture";

describe("fixtures/strand", () => {
  test("builds a strand with generated defaults", () => {
    const subSubjectId = generateId("some-sub-subject", "sub-subject");

    expect(
      fixtureStrand(
        { slug: "some-test" },
        { subSubjectSlug: "some-sub-subject" },
      ),
    ).toEqual({
      _id: generateId("some-test", "strand"),
      _subSubjectId: subSubjectId,
      slug: "some-test",
      name: "Some test",
      description: "Strand description",
      deliverySubjectIds: [subSubjectId],
    });
  });

  test("allows partial data to override generated values", () => {
    expect(
      fixtureStrand(
        {
          _id: "custom-id",
          _subSubjectId: "custom-sub-subject-id",
          slug: "custom-strand",
          name: "Custom strand",
          description: "Custom description",
          deliverySubjectIds: ["custom-sub-subject-id"],
        },
        { subSubjectSlug: "ignored-sub-subject" },
      ),
    ).toEqual({
      _id: "custom-id",
      _subSubjectId: "custom-sub-subject-id",
      slug: "custom-strand",
      name: "Custom strand",
      description: "Custom description",
      deliverySubjectIds: ["custom-sub-subject-id"],
    });
  });
});
