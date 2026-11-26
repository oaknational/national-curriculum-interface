import { describe, expect, test } from "vitest";

import { pageKey, routeContext } from "./routeContext";
import { setSubjectMap } from "./subjectMap";

describe("routeContext", () => {
  test("returns controlled context for the home and subject pages", () => {
    expect(routeContext("/")).toEqual({ page_type: "home" });
    expect(routeContext("/subjects/mathematics/by-keystage/overview")).toEqual({
      page_type: "subject",
      sub_subject: "mathematics",
      view_mode: "by_keystage",
    });
  });

  test("keeps the category's view mode on overview pages", () => {
    expect(routeContext("/subjects/mathematics/by-strand/overview")).toEqual({
      page_type: "subject",
      sub_subject: "mathematics",
      view_mode: "by_strand",
    });
    expect(routeContext("/subjects/mathematics")).toEqual({
      page_type: "subject",
      sub_subject: "mathematics",
    });
  });

  test("parses curriculum fields from strand and key-stage URLs", () => {
    expect(routeContext("/subjects/mathematics/by-keystage/year4")).toEqual({
      page_type: "curriculum",
      sub_subject: "mathematics",
      view_mode: "by_keystage",
      year_group: "year4",
    });
    expect(routeContext("/subjects/history/by-keystage/ks3")).toEqual({
      page_type: "curriculum",
      sub_subject: "history",
      view_mode: "by_keystage",
      key_stage: "ks3",
    });
    expect(
      routeContext(
        "/subjects/relationships,-sex-and-health-education/by-keystage/primary",
      ),
    ).toEqual({
      page_type: "curriculum",
      sub_subject: "relationships,-sex-and-health-education",
      view_mode: "by_keystage",
      phase: "primary",
    });
    expect(routeContext("/subjects/english/by-keystage/year3&4")).toEqual({
      page_type: "curriculum",
      sub_subject: "english",
      view_mode: "by_keystage",
      year_group: "year3&4",
    });
    expect(routeContext("/subjects/history/by-keystage/ks1&ks2")).toEqual({
      page_type: "curriculum",
      sub_subject: "history",
      view_mode: "by_keystage",
      key_stage: "ks1&ks2",
    });
    expect(routeContext("/subjects/computing/by-strand/programming")).toEqual({
      page_type: "curriculum",
      sub_subject: "computing",
      view_mode: "by_strand",
      strand: "programming",
    });
  });

  test("decodes slugs the browser percent-encodes, such as RSHE's comma", () => {
    expect(
      routeContext(
        "https://example.test/subjects/relationships%2C-sex-and-health-education/by-keystage/primary",
      ),
    ).toEqual({
      page_type: "curriculum",
      sub_subject: "relationships,-sex-and-health-education",
      view_mode: "by_keystage",
      phase: "primary",
    });
    expect(
      routeContext(
        "/subjects/english/by-keystage/year3%264/content-descriptor/1",
      ),
    ).toEqual({
      page_type: "curriculum",
      sub_subject: "english",
      view_mode: "by_keystage",
      year_group: "year3&4",
    });
  });

  test("leaves subject out when the parent subject isn't known", () => {
    const context = routeContext("/subjects/biology/by-keystage/ks3");

    expect(context).toEqual({
      page_type: "curriculum",
      sub_subject: "biology",
      view_mode: "by_keystage",
      key_stage: "ks3",
    });
    expect(context).not.toHaveProperty("subject");
  });

  test("includes the selected sub-strand filter in strand context", () => {
    expect(
      routeContext(
        "/subjects/computing/by-strand/programming?subStrand=algorithms",
      ),
    ).toEqual({
      page_type: "curriculum",
      sub_subject: "computing",
      view_mode: "by_strand",
      strand: "programming",
      sub_strand: "algorithms",
    });
  });

  test("does not add a sub-strand filter to key-stage context", () => {
    expect(
      routeContext("/subjects/computing/by-keystage/ks3?subStrand=algorithms"),
    ).toEqual({
      page_type: "curriculum",
      sub_subject: "computing",
      view_mode: "by_keystage",
      key_stage: "ks3",
    });
  });

  test("retains the parent curriculum context for descriptor deep links", () => {
    expect(
      routeContext(
        "/subjects/history/by-keystage/ks3/content-descriptor/1A-01",
      ),
    ).toEqual({
      page_type: "curriculum",
      sub_subject: "history",
      view_mode: "by_keystage",
      key_stage: "ks3",
    });
  });

  test("does not treat an unknown subject category as a strand view", () => {
    expect(
      routeContext("/subjects/computing/not-a-category/programming"),
    ).toEqual({
      page_type: "subject",
      sub_subject: "computing",
    });
  });

  test("uses the view URL as a page key regardless of filters and descriptor modal suffixes", () => {
    const base = "/subjects/computing/by-strand/programming";

    expect(pageKey(base)).toBe(base);
    expect(pageKey(`${base}?subStrand=algorithms`)).toBe(base);
    expect(pageKey(`${base}/content-descriptor/1A-01`)).toBe(base);
    expect(pageKey(`${base}/sub-content-descriptor/1A-01a?foo=bar`)).toBe(base);
    expect(pageKey("/subjects/computing/by-strand/data")).not.toBe(base);
  });

  test("reports policy, accessibility and glossary pages", () => {
    expect(routeContext("/cookie-policy")).toEqual({ page_type: "policy" });
    expect(routeContext("/privacy-policy")).toEqual({ page_type: "policy" });
    expect(routeContext("/terms-and-conditions")).toEqual({
      page_type: "policy",
    });
    expect(routeContext("/accessibility")).toEqual({
      page_type: "accessibility",
    });
    expect(routeContext("/subjects/computing/glossary")).toEqual({
      page_type: "glossary",
      sub_subject: "computing",
    });
  });

  test("reports the parent subject of a sub-subject", () => {
    setSubjectMap(new Map([["reading", "english"]]));
    try {
      expect(routeContext("/subjects/reading/by-strand/overview")).toEqual({
        page_type: "subject",
        subject: "english",
        sub_subject: "reading",
        view_mode: "by_strand",
      });
    } finally {
      setSubjectMap(new Map());
    }
  });
});
