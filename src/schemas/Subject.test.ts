import { describe, expect, test } from "vitest";

import { SubjectSchema } from "./Subject";

import { store } from "@/fixtures/basic";

describe("Subject", () => {
  test("validates subject mock data", () => {
    for (const subject of store.subject) {
      const result = SubjectSchema.safeParse(subject);
      if (!result.success) {
        console.error(result.error);
      }
      expect(result.success).toBe(true);
    }
  });
});
