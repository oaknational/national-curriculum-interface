import { afterEach, describe, expect, test } from "vitest";

import { buildSubjectMap, parentSubjectOf, setSubjectMap } from "./subjectMap";

import { fixtureSubject } from "@/fixtures/builders/subject";
import { fixtureSubSubject } from "@/fixtures/builders/subsubject";

describe("subject map", () => {
  afterEach(() => {
    setSubjectMap(new Map());
  });

  test("maps each sub-subject to its parent subject's slug", () => {
    const english = fixtureSubject({ slug: "english-map-test" });
    const reading = fixtureSubSubject(
      { slug: "reading-map-test" },
      { subjectSlug: "english-map-test" },
    );

    expect(buildSubjectMap([english], [reading])).toEqual(
      new Map([["reading-map-test", "english-map-test"]]),
    );
  });

  test("leaves out sub-subjects with no parent", () => {
    fixtureSubject({ slug: "parent-map-test" });
    const orphan = {
      ...fixtureSubSubject(
        { slug: "orphan-map-test" },
        { subjectSlug: "parent-map-test" },
      ),
      _subjectId: null,
    };

    expect(buildSubjectMap([], [orphan]).size).toBe(0);
  });

  test("is undefined when the parent subject isn't known", () => {
    setSubjectMap(new Map([["reading", "english"]]));

    expect(parentSubjectOf("reading")).toBe("english");
    expect(parentSubjectOf("mathematics")).toBeUndefined();
  });

  test("ignores inherited object keys", () => {
    expect(parentSubjectOf("constructor")).toBeUndefined();
    expect(parentSubjectOf("__proto__")).toBeUndefined();
  });
});
