import { describe, expect, test } from "vitest";

import { StrandSchema } from "./Strand";

import { store } from "@/fixtures/basic";

describe("Strand", () => {
  test("validates strand mock data", () => {
    for (const strand of store.strand) {
      const result = StrandSchema.safeParse(strand);
      if (!result.success) {
        console.error(result.error);
      }
      expect(result.success).toBe(true);
    }
  });
});
