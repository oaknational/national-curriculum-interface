import { describe, expect, test } from "vitest";

import { SubSubjectSchema } from "./SubSubject";

import { store } from "@/fixtures/basic";

describe("SubSubject", () => {
  test("validates subsubject mock data", () => {
    for (const subsubject of store.subsubject) {
      const result = SubSubjectSchema.safeParse(subsubject);
      if (!result.success) {
        console.error(result.error);
      }
      expect(result.success).toBe(true);
    }
  });

  test("accepts a migrated subject_practices object", () => {
    const migrated = {
      ...store.subsubject[0],
      subject_practices: {
        title: "Mathematical practices",
        intro: "Practices are the ways of working mathematically.",
        practices: [
          {
            name: "Represent",
            statements: ["use representations to model situations"],
          },
        ],
        notes: "Fluency here means procedural fluency.",
      },
    };
    expect(SubSubjectSchema.safeParse(migrated).success).toBe(true);
  });

  test("tolerates a half-authored subject_practices object", () => {
    const partial = {
      ...store.subsubject[0],
      subject_practices: { practices: [] },
    };
    const result = SubSubjectSchema.safeParse(partial);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.subject_practices?.title).toBe("");
    }
  });
});
