import { describe, expect, test } from "vitest";

import { GlossarySchema } from "./Glossary";

import { store } from "@/fixtures/basic";

describe("Glossary", () => {
  test("validates glossary mock data", () => {
    expect(store.glossary.length).toBeGreaterThan(0);
    for (const term of store.glossary) {
      const result = GlossarySchema.safeParse(term);
      if (!result.success) {
        console.error(result.error);
      }
      expect(result.success).toBe(true);
    }
  });

  test("defaults missing examples to none", () => {
    expect(
      GlossarySchema.parse({ name: "Pitch", description: "", subjectId: "1" })
        .examples,
    ).toEqual([]);
  });
});
