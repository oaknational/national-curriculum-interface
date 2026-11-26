import { afterEach, describe, expect, test } from "vitest";

import { getDataset } from "./dataset";

describe("getDataset", () => {
  afterEach(() => {
    delete process.env.DATASET;
  });
  test("defaults to staging", () => {
    expect(getDataset()).toEqual("staging");
  });

  test("returns production when DATASET is set to production", () => {
    process.env.DATASET = "production";
    expect(getDataset()).toEqual("production");
  });
  test("returns staging when DATASET is set to staging", () => {
    process.env.DATASET = "staging";
    expect(getDataset()).toEqual("staging");
  });
  test("if invalid it throws an error", () => {
    process.env.DATASET = "foobar";
    expect(() => getDataset()).toThrow("Invalid DATASET: foobar");
  });
});
