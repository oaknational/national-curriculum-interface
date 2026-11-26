import { describe, expect, test } from "vitest";

import { fixtureSubject } from "./subject";

describe("fixtures/subject", () => {
  test(fixtureSubject, () => {
    expect(
      fixtureSubject({
        _id: "0",
        slug: "some-test",
      }),
    ).toEqual({
      _id: "0",
      slug: "some-test",
      name: "Some test",
    });
  });
});
