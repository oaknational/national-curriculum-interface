import katex from "@vscode/markdown-it-katex";
import MarkdownIt from "markdown-it";
import { describe, expect, it } from "vitest";

import { curriculumSlice } from "./curriculum";
import { bullet, markdownText } from "./text";

import { getSubjectTree, selectStrandContent } from "@/utils/store-helpers";
import { SubContentDescriptorSchema } from "@/schemas/SubContentDescriptor";

function render(source: string): HTMLDivElement {
  const parser = new MarkdownIt({ html: true }).use(katex, {
    enableFencedBlocks: true,
  });
  const result = document.createElement("div");
  result.innerHTML = parser.render(source);
  return result;
}

function expressions(element: Element): string[] {
  return [
    ...element.querySelectorAll('annotation[encoding="application/x-tex"]'),
  ].map((annotation) => annotation.textContent ?? "");
}

describe("Markdown maths with VS Code's KaTeX parser", () => {
  const exercise =
    "Find 75% of 64. Tick all the methods that give the correct answer:\n\nA. 64 ÷ 4 × 3\nB. 64 × 0.75\nC. 64 ÷ 75 × 100\nD: 75 x 0.64\n\nChoose one correct method and use it to calculate the answer.\n\nA school has 240 pupils.\n\n$$\\frac{3}{8}$$ of the pupils walk to school.\n\nHow many pupils walk to school?";

  it.each([0, 1, 2, 3])(
    "renders the reported fraction and keeps options on separate lines at list depth %i",
    (depth) => {
      let source = markdownText(exercise);
      for (let index = 0; index < depth; index++) source = bullet(source);
      const rendered = render(source);
      expect(rendered.querySelectorAll(".katex-error")).toHaveLength(0);
      expect(expressions(rendered)).toEqual(["\\frac{3}{8}"]);
      expect(rendered.textContent).toContain("of the pupils walk to school.");
      expect(rendered.textContent).toContain("How many pupils walk to school?");
      const options = [...rendered.querySelectorAll("p")].find((paragraph) =>
        paragraph.textContent?.startsWith("A. 64"),
      );
      expect(options?.querySelectorAll("br")).toHaveLength(3);
    },
  );

  it.each([
    [
      "$$\\frac{9}{4} \\times \\frac{8}{3}$$.",
      "\\frac{9}{4} \\times \\frac{8}{3}",
    ],
    ["$$\\frac{a}{b}$$ in place of a ÷ b", "\\frac{a}{b}"],
    ["How many $$\\frac{3}{8}$$s are there?", "\\frac{3}{8}"],
    ["x$$y$$z", "y"],
  ])(
    "renders a formula followed by prose or punctuation: %s",
    (source, tex) => {
      const rendered = render(markdownText(source!));
      expect(rendered.querySelectorAll(".katex-error")).toHaveLength(0);
      expect(expressions(rendered)).toEqual([tex]);
    },
  );

  it("renders standalone and multiline expressions as display blocks without changing their TeX", () => {
    const tex = "\\begin{aligned}a&=b\\\\\nc&=d\\end{aligned}";
    const rendered = render(
      bullet(markdownText(`An equation:\n\n$$${tex}$$\n\nThen $$x^2$$.`)),
    );
    expect(rendered.querySelectorAll(".katex-error")).toHaveLength(0);
    expect(rendered.querySelectorAll(".katex-block")).toHaveLength(1);
    expect(expressions(rendered)).toEqual([tex + "\n", "x^2"]);
  });

  it("leaves literal dollar amounts as prose", () => {
    const rendered = render(
      markdownText("Compare $5 with $3. The difference is $2."),
    );
    expect(expressions(rendered)).toHaveLength(0);
    expect(rendered.textContent).toContain(
      "Compare $5 with $3. The difference is $2.",
    );
  });

  it("keeps unlabelled child statements separate from parent guidance and examples", async () => {
    const tree = (await getSubjectTree("mathematics"))!;
    const data = selectStrandContent(tree, tree.strands[0]!.slug)!;
    const parent = {
      ...data.contentdescriptors[0]!,
      name: "Parent statement",
      supporting_guidance: [
        "Parent guidance\n\n$$\\begin{aligned}a&=b\\\\\nc&=d\\end{aligned}$$",
      ],
      examples: "Parent example",
    };
    const firstChild = SubContentDescriptorSchema.parse({
      _id: "first-child",
      _contentDescriptorId: parent._id,
      slug: "first-child",
      name: "First child",
      type: "sub-content-descriptor",
      supporting_guidance: "Child guidance",
      examples: "Child example",
    });
    const source = curriculumSlice({
      ...data,
      strands: [data.strand],
      contentdescriptors: [
        parent,
        {
          ...parent,
          _id: "sibling",
          name: "Sibling statement",
          supporting_guidance: null,
          examples: null,
        },
      ],
      subcontentdescriptors: [
        firstChild,
        {
          ...firstChild,
          _id: "second-child",
          name: "Second child",
          supporting_guidance: null,
          examples: null,
        },
      ],
    });
    expect(source).not.toContain("Statutory statements");
    expect(source).not.toContain("Statutory sub-statements");
    const rendered = render(source);
    const parents = rendered.querySelectorAll(":scope > ul > li");
    expect(parents).toHaveLength(2);
    const owner = parents[0]!;
    const notes = owner.querySelector(":scope > blockquote")!;
    expect(notes.textContent).toContain("Parent guidance");
    expect(notes.textContent).toContain("Parent example");
    expect(notes.textContent).not.toContain("First child");
    const children = owner.querySelectorAll(":scope > ul > li");
    expect(children).toHaveLength(2);
    expect(children[0]!.textContent).toContain("First child");
    expect(children[0]!.textContent).toContain("Child guidance");
    expect(children[0]!.textContent).toContain("Child example");
    expect(children[1]!.textContent?.trim()).toBe("Second child");
    expect(parents[1]!.textContent?.trim()).toBe("Sibling statement");
    expect(notes.compareDocumentPosition(children[0]!)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    expect(rendered.querySelectorAll(".katex-error")).toHaveLength(0);
    expect(expressions(rendered).map((tex) => tex.trim())).toEqual([
      "\\begin{aligned}a&=b\\\\\nc&=d\\end{aligned}",
    ]);
  });

  it("renders inline TeX pipes inside a phonics table cell", async () => {
    const tree = (await getSubjectTree("languages"))!;
    const data = selectStrandContent(tree, "phonics")!;
    const descriptor = data.contentdescriptors[0]!;
    const source = curriculumSlice({
      ...data,
      strands: [data.strand],
      contentdescriptors: [
        {
          ...descriptor,
          languageVariants: [
            { language: "french", graphemes: "x", examples: "$$\\|x\\|$$" },
          ],
        },
      ],
    });
    const rendered = render(source);
    expect(rendered.querySelectorAll(".katex-error")).toHaveLength(0);
    expect(rendered.querySelectorAll("tbody tr td")).toHaveLength(4);
    expect(expressions(rendered)).toEqual(["\\|x\\|"]);
  });
});
