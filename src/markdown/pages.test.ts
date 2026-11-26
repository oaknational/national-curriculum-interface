import { describe, expect, it } from "vitest";

import {
  markdownIndex,
  markdownPage,
  markdownResponse,
  markdownStaticParams,
} from "./pages";
import { markdownText } from "./text";

import { getMany } from "@/backend";
import {
  byKeyStageStaticParams,
  byStrandStaticParams,
  glossaryStaticParams,
} from "@/utils/static-params";
import { getSubjectTree, selectStrandContent } from "@/utils/store-helpers";

describe("Markdown routes using the app's mock curriculum", () => {
  it("covers every website browse view, and every generated Markdown URL resolves", async () => {
    const params = await markdownStaticParams();
    const keys = new Set(
      params.map(
        ({ subjectSlug, view }) => `${subjectSlug}/${view?.join("/")}`,
      ),
    );
    for (const { subjectSlug, bySlugs } of await byKeyStageStaticParams()) {
      expect(keys.has(`${subjectSlug}/by-keystage/${bySlugs.join("/")}`)).toBe(
        true,
      );
    }
    for (const { subjectSlug, bySlugs } of await byStrandStaticParams()) {
      expect(keys.has(`${subjectSlug}/by-strand/${bySlugs.join("/")}`)).toBe(
        true,
      );
    }
    for (const { subjectSlug } of await glossaryStaticParams()) {
      expect(keys.has(`${subjectSlug}/glossary`)).toBe(true);
    }
    for (const param of params) {
      const body = await markdownPage(param);
      expect(body, JSON.stringify(param)).not.toBeNull();
      expect(body).not.toContain("undefined");
      expect(body).not.toContain("<script");
    }
  });

  it("includes every source descriptor, child, guidance entry and TeX token in complete subjects", async () => {
    for (const subject of await getMany("subsubject")) {
      const tree = (await getSubjectTree(subject.slug))!;
      const body = (await markdownPage({ subjectSlug: subject.slug }))!;
      const unindentedBody = body.replace(/^[ \t]+/gm, "");
      for (const strand of tree.strands) {
        const slice = selectStrandContent(tree, strand.slug)!;
        const records = [
          ...slice.contentdescriptors,
          ...slice.subcontentdescriptors,
        ];
        for (const record of records) {
          // Phoneme name has a separately labelled first line and description.
          for (const line of record.name.split("\n").filter(Boolean)) {
            expect(body, `${subject.slug}: ${record.slug}`).toContain(
              markdownText(line.trim()),
            );
          }
          for (const value of [record.supporting_guidance, record.examples]) {
            for (const entry of typeof value === "string"
              ? [value]
              : (value ?? [])) {
              if (entry.trim())
                expect(unindentedBody, record.slug).toContain(
                  markdownText(entry).replace(/^[ \t]+/gm, ""),
                );
            }
          }
          for (const token of record.name.matchAll(/\$\$[\s\S]*?\$\$/g))
            expect(body).toContain(token[0].slice(2, -2).trim());
        }
      }
    }
  });

  it("deep-links to a child with its parent context and without unrelated children", async () => {
    const body = await markdownPage({
      subjectSlug: "history",
      view: [
        "by-keystage",
        "ks3",
        "sub-content-descriptor",
        "british-history.ks3.sub-0",
      ],
    });
    expect(body).toContain("British history — KS3");
    expect(body).not.toContain("to British history — KS3");
    expect(body).toContain("Sample label: K\\-17 on the fictional kite.");
    expect(body).not.toContain("British history — KS3, part 2");
    expect(body).not.toContain("World history — KS3");
  });

  it("includes the website's key stage overview in year views", async () => {
    const tree = (await getSubjectTree("english"))!;
    const body = await markdownPage({
      subjectSlug: "english",
      view: ["by-keystage", "year1"],
    });
    expect(body).toContain("## Key stage overview");
    expect(body).toContain(markdownText(tree.subsubject.ks1_description));
  });

  it.each([
    { subjectSlug: "unknown" },
    { subjectSlug: "english", view: ["downloads"] },
    { subjectSlug: "english", view: ["by-keystage", "ks99"] },
    { subjectSlug: "english", view: ["by-strand", "unknown"] },
    {
      subjectSlug: "english",
      view: ["by-keystage", "overview", "content-descriptor", "anything"],
    },
    {
      subjectSlug: "english",
      view: ["by-keystage", "year1", "wrong-kind", "anything"],
    },
    {
      subjectSlug: "english",
      view: ["by-keystage", "year1", "content-descriptor", "unknown"],
    },
    {
      subjectSlug: "english",
      view: [
        "by-keystage",
        "year1",
        "content-descriptor",
        "reading-comprehension.ks4",
      ],
    },
    { subjectSlug: "mathematics", view: ["glossary"] },
  ])("returns 404 for invalid or out-of-view requests: %j", async (params) => {
    const response = markdownResponse(await markdownPage(params));
    expect(response.status).toBe(404);
    expect(response.headers.get("Content-Type")).toContain("text/plain");
  });

  it("uses phase labels and retains the RSHE guidance link", async () => {
    const body = await markdownPage({
      subjectSlug: "relationships,-sex-and-health-education",
      view: ["by-keystage", "primary"],
    });
    expect(body).toContain("— Primary");
    expect(body).toContain("RSHE statutory guidance");
    expect(body).toContain(
      "https://www.gov.uk/government/publications/relationships-education",
    );
  });

  it("serves a discoverable subject index with the correct Markdown media type", async () => {
    const body = await markdownIndex();
    expect(body).toContain("[English](</markdown/subjects/english>)");
    const response = markdownResponse(body);
    expect(response.status).toBe(200);
    expect(response.headers.get("Content-Type")).toBe(
      "text/markdown; charset=utf-8",
    );
    expect(response.headers.get("X-Content-Type-Options")).toBe("nosniff");
  });
});
