import { describe, expect, test } from "vitest";

import { isPhoneme, splitPhonemeName } from "./phoneme";

describe("splitPhonemeName", () => {
  test("splits the IPA symbol from the description", () => {
    expect(
      splitPhonemeName(
        "/i/\nSynthetic phonics row 1. The cells contain invented display values, not pronunciation guidance.",
      ),
    ).toEqual({
      symbol: "/i/",
      description:
        "Synthetic phonics row 1. The cells contain invented display values, not pronunciation guidance.",
    });
  });

  test("trims whitespace authored around the symbol", () => {
    expect(
      splitPhonemeName(
        "/i:/ \nSynthetic phonics row 2. The cells contain invented display values, not pronunciation guidance.",
      ).symbol,
    ).toBe("/i:/");
  });

  test("keeps the line breaks inside a multi-line description", () => {
    expect(splitPhonemeName("/j/\nthe yod\nreduces to one syllable")).toEqual({
      symbol: "/j/",
      description: "the yod\nreduces to one syllable",
    });
  });

  test("splits on Windows line endings", () => {
    expect(splitPhonemeName("/w/\r\nvoiced labial-velar approximant")).toEqual({
      symbol: "/w/",
      description: "voiced labial-velar approximant",
    });
  });

  test("gives an empty description to a name on one line", () => {
    expect(splitPhonemeName("/a/")).toEqual({ symbol: "/a/", description: "" });
  });
});

describe("isPhoneme", () => {
  test("is true only for phoneme descriptors", () => {
    expect(isPhoneme({ type: "phoneme" })).toBe(true);
    expect(isPhoneme({ type: "word-list" })).toBe(false);
  });
});
