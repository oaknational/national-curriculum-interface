import { describe, expect, test } from "vitest";

import {
  generateId,
  generateSlugIdPair,
  getIdForSlug,
  nameFromSlug,
} from "./fixture";

describe("generateId", () => {
  test("is unique", () => {
    const item1 = generateId("test-1", "foo");
    const item2 = generateId("test-2", "foo");
    expect(item1).not.toEqual(item2);
  });

  test("is same for same key", () => {
    const item1 = generateId("test-1", "foo");
    const item2 = generateId("test-1", "foo");
    expect(item1).toEqual(item2);
  });

  test("differs be scope", () => {
    const item1 = generateId("test-1", "foo");
    const item2 = generateId("test-1", "bar");
    expect(item1).not.toEqual(item2);
  });
});

test("nameFromSlug", () => {
  expect(nameFromSlug("foo")).toEqual("Foo");
  expect(nameFromSlug("foo-bar-baz")).toEqual("Foo bar baz");
});

describe("generateSlugIdPair", () => {
  test("returns correct shape", () => {
    const result = generateSlugIdPair("test-1", "foo");
    expect(result).toEqual({
      slug: "test-1",
      _id: expect.anything(),
    });
  });
});

describe("getIdForSlug", () => {
  test("returns same id", () => {
    const id = generateId("test-1", "foo");
    const result = getIdForSlug("test-1", "foo");
    expect(id).toEqual(result);
  });

  test("returns different when scope differs", () => {
    const id = generateId("test-1", "foo");
    const result = getIdForSlug("test-1", "bar");
    expect(id).not.toEqual(result);
  });
});
