// @vitest-environment node
import { mkdir, mkdtemp, rm, writeFile } from "fs/promises";
import { tmpdir } from "os";
import path from "path";

import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import { fixtureMathHtml } from "@/fixtures/builders/mathHtml";
import { mathTokens, type MathHtmlMap } from "@/utils/portableText";

// Pages must only look maths up; the speech engine is for the build step.
vi.mock("mathjax-full/js/a11y/sre", () => {
  throw new Error("the speech engine was loaded outside the build step");
});

vi.mock("@/backend", () => vi.importActual("@/backend/mock"));

let cwd: string;

beforeEach(async () => {
  vi.resetModules();
  cwd = await mkdtemp(path.join(tmpdir(), "subject-math-"));
  vi.spyOn(process, "cwd").mockReturnValue(cwd);
});

afterEach(async () => {
  vi.restoreAllMocks();
  await rm(cwd, { recursive: true, force: true });
});

async function writeRenderedMath(mathHtml: MathHtmlMap) {
  const { MATH_HTML_FILE } = await import("./subject-math");
  const file = path.join(cwd, MATH_HTML_FILE);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, JSON.stringify(mathHtml));
}

describe("subject maths", () => {
  test("never loads the speech engine", async () => {
    await expect(import("./subject-math")).resolves.toBeDefined();
  });

  test("getSubjectMathHtml returns the subject's maths rendered at build time", async () => {
    await writeRenderedMath(fixtureMathHtml(["$$2^2$$ $$9^9$$"]));
    const { getSubjectMathHtml } = await import("./subject-math");

    expect(await getSubjectMathHtml("mathematics")).toEqual(
      fixtureMathHtml(["$$2^2$$"]),
    );
  });

  test("fails, naming the build step, when the rendered maths is missing", async () => {
    const { getSubjectMathHtml } = await import("./subject-math");

    await expect(getSubjectMathHtml("mathematics")).rejects.toThrow(
      /render-maths/,
    );
  });

  test("fails, naming the build step, when the rendered maths is corrupt", async () => {
    const { MATH_HTML_FILE, getSubjectMathHtml } =
      await import("./subject-math");
    const file = path.join(cwd, MATH_HTML_FILE);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, '{"$$2^2$$": {"label"');

    await expect(getSubjectMathHtml("mathematics")).rejects.toThrow(
      /render-maths/,
    );
  });

  test("allMathTexts gathers every subject's maths for the build step", async () => {
    const { allMathTexts } = await import("./subject-math");

    expect(mathTokens(await allMathTexts())).toEqual(new Set(["$$2^2$$"]));
  });
});
