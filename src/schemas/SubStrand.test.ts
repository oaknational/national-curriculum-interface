import { describe, expect, test } from "vitest";

import { SubStrandSchema } from "./SubStrand";

import { store } from "@/fixtures/basic";

describe("SubStrand", () => {
  test("validates substrand mock data", () => {
    for (const substrand of store.substrand) {
      const result = SubStrandSchema.safeParse(substrand);
      if (!result.success) {
        console.error(result.error);
      }
      expect(result.success).toBe(true);
    }
  });
});
