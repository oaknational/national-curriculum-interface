import { describe, expect, test } from "vitest";

import { fixtureSubSubject } from "./subsubject";

import { generateId } from "@/utils/fixture";

describe("fixtures/subSubject", () => {
  test("builds a sub-subject with generated defaults", () => {
    const subjectId = generateId("some-subject", "subject");

    expect(
      fixtureSubSubject({ slug: "some-test" }, { subjectSlug: "some-subject" }),
    ).toEqual({
      _id: generateId("some-test", "sub-subject"),
      _subjectId: subjectId,
      slug: "some-test",
      name: "Some test",
      rationale: "",
      aims: [],
      tools_and_datasets: "",
      ks1_description: "",
      ks2_description: "",
      ks3_description: "",
      ks4_description: "",
    });
  });

  test("allows partial data to override generated values", () => {
    expect(
      fixtureSubSubject(
        {
          _id: "custom-id",
          _subjectId: "custom-subject-id",
          slug: "custom-sub-subject",
          name: "Custom sub-subject",
          rationale: "A compelling rationale.",
          aims: ["Aim one.", "Aim two."],
          tools_and_datasets: "Calculators from Year 6 onwards.",
          ks1_description: "KS1 content.",
          ks2_description: "KS2 content.",
          ks3_description: "KS3 content.",
          ks4_description: "KS4 content.",
        },
        { subjectSlug: "ignored-subject" },
      ),
    ).toEqual({
      _id: "custom-id",
      _subjectId: "custom-subject-id",
      slug: "custom-sub-subject",
      name: "Custom sub-subject",
      rationale: "A compelling rationale.",
      aims: ["Aim one.", "Aim two."],
      tools_and_datasets: "Calculators from Year 6 onwards.",
      ks1_description: "KS1 content.",
      ks2_description: "KS2 content.",
      ks3_description: "KS3 content.",
      ks4_description: "KS4 content.",
    });
  });
});
