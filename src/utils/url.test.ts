import { describe, expect, test } from "vitest";

import {
  buildByKeystageUrl,
  buildByStrandUrl,
  buildSubjectOverviewUrl,
  decodeUrlComponents,
} from "./url";

import { Category } from "@/config/constants";

describe("decodeUrlComponents", () => {
  test("string", () => {
    const output = decodeUrlComponents({
      foo: "year5%266",
      bar: "year3",
    });
    expect(output).toEqual({
      foo: "year5&6",
      bar: "year3",
    });
  });

  test("array", () => {
    const output = decodeUrlComponents({
      foo: ["year5%266", "year2"],
      bar: ["year3"],
    });
    expect(output).toEqual({
      foo: ["year5&6", "year2"],
      bar: ["year3"],
    });
  });

  test("mixed", () => {
    const output = decodeUrlComponents({
      foo: ["year5%266", "year2"],
      bar: ["year3"],
      baz: "year1%262",
    });
    expect(output).toEqual({
      foo: ["year5&6", "year2"],
      bar: ["year3"],
      baz: "year1&2",
    });
  });
});

describe("buildSubjectOverviewUrl", () => {
  test("defaults to the by-keystage overview", () => {
    expect(buildSubjectOverviewUrl("computing")).toEqual(
      "/subjects/computing/by-keystage/overview",
    );
  });

  test("builds the overview for a given category", () => {
    expect(buildSubjectOverviewUrl("computing", Category.BY_STRAND)).toEqual(
      "/subjects/computing/by-strand/overview",
    );
  });
});

describe("buildByKeystageUrl", () => {
  test("builds a subject by key stage URL", () => {
    expect(buildByKeystageUrl("computing", "ks2")).toEqual(
      "/subjects/computing/by-keystage/ks2",
    );
  });
});

describe("buildByStrandUrl", () => {
  test("builds a subject by strand URL", () => {
    expect(buildByStrandUrl("computing", "programming")).toEqual(
      "/subjects/computing/by-strand/programming",
    );
  });
});
