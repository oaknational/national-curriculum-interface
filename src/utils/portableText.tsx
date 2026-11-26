import z from "zod";
import { MissingComponentHandler } from "@portabletext/react";

import {
  enrichDescriptorTextWithGlossary,
  type GlossaryIndex,
} from "@/utils/glossary";
import { parseStem } from "@/utils/stem";

export const portableTextSpanSchema = z.object({
  _type: z.literal("span"),
  text: z.string(),
  marks: z.array(z.string()).optional(),
});
export type PortableTextSpan = z.infer<typeof portableTextSpanSchema>;

const portableTextMathSchema = z.object({
  _type: z.literal("math"),
  text: z.string(),
  label: z.string(),
  svg: z.string(),
});
export type PortableTextMath = z.infer<typeof portableTextMathSchema>;

const portableTextLinkMarkSchema = z.object({
  _key: z.string(),
  _type: z.literal("link"),
  href: z.string(),
});

const portableTextGlossaryMarkSchema = z.object({
  _key: z.string(),
  _type: z.literal("glossary"),
  term: z.string(),
});

export const portableTextTextSchema = z.object({
  _type: z.literal("block"),
  style: z.string(),
  listItem: z.string().optional(),
  level: z.number().optional(),
  children: z.array(z.union([portableTextSpanSchema, portableTextMathSchema])),
  markDefs: z
    .array(
      z.union([portableTextLinkMarkSchema, portableTextGlossaryMarkSchema]),
    )
    .optional(),
});
export type PortableTextText = z.infer<typeof portableTextTextSchema>;

export const portableTextItemSchema = z.union([
  portableTextTextSchema,
  portableTextSpanSchema,
]);
export type PortableTextItem = z.infer<typeof portableTextItemSchema>;

/** An expression's spoken form, for screen readers, and its MathJax svg. */
export type RenderedMath = { label: string; svg: string };

/**
 * Rendered maths keyed by the raw `$$…$$` token. Client components import this
 * module, so it must never import `mathjax-full`.
 */
export type MathHtmlMap = Record<string, RenderedMath>;

/** Each `$$…$$` token in the texts, once. */
export function mathTokens(texts: Iterable<string>): Set<string> {
  const tokens = new Set<string>();
  for (const text of texts) {
    if (!text.includes("$$")) continue;
    for (const segment of parseStem(text).flat()) {
      if (segment.type === "math") tokens.add(segment.value);
    }
  }
  return tokens;
}

/** The rendered maths the texts use, leaving out any that was never rendered. */
export function pickMathHtml(
  texts: Iterable<string>,
  rendered: MathHtmlMap,
): MathHtmlMap {
  const mathHtml: MathHtmlMap = {};
  for (const token of mathTokens(texts)) {
    if (rendered[token] !== undefined) mathHtml[token] = rendered[token];
  }
  return mathHtml;
}

export type GlossaryOptions = {
  index: GlossaryIndex;
  /** A term not to link, e.g. the one being defined. */
  excludeTerm?: string;
};

export function stemToPortableText(
  text: string,
  mathHtml: MathHtmlMap = {},
  style = "normal",
  glossary?: GlossaryOptions,
) {
  const lines = parseStem(text);
  const enrichedLines = glossary
    ? enrichDescriptorTextWithGlossary(
        lines,
        glossary.index,
        glossary.excludeTerm,
      )
    : lines;

  return enrichedLines.map((line) => {
    const block: PortableTextText = {
      _type: "block",
      style,
      children: [],
    };
    let markKeyCounter = 0;

    for (const segment of line) {
      if (segment.type === "math") {
        const rendered = mathHtml[segment.value];
        if (rendered === undefined) {
          // Missing from the map: show the source TeX rather than drop the text.
          console.warn(
            `[portableText] no rendered math for ${segment.value} — falling back to source TeX`,
          );
          block.children.push({ _type: "span", text: segment.value });
        } else {
          block.children.push({
            _type: "math",
            text: segment.value,
            ...rendered,
          });
        }
      } else if (segment.type === "link") {
        const markKey = `link-${markKeyCounter++}`;
        if (!block.markDefs) block.markDefs = [];
        block.markDefs.push({
          _key: markKey,
          _type: "link",
          href: segment.href,
        });
        block.children.push({
          _type: "span",
          text: segment.text,
          marks: [markKey],
        });
      } else if (segment.type === "glossary") {
        const markKey = `glossary-${markKeyCounter++}`;
        if (!block.markDefs) block.markDefs = [];
        block.markDefs.push({
          _key: markKey,
          _type: "glossary",
          term: segment.term,
        });
        block.children.push({
          _type: "span",
          text: segment.text,
          marks: [markKey],
        });
      } else {
        block.children.push({ _type: "span", text: segment.value });
      }
    }

    return block;
  });
}

/**
 * A stem as one line of plain text, for attributes such as `aria-label`. Maths
 * reads as its spoken label, or its source TeX if it wasn't rendered.
 */
export function stemToLabel(text: string, mathHtml: MathHtmlMap = {}) {
  return parseStem(text)
    .map((line) =>
      line
        .map((segment) => {
          if (segment.type === "math")
            return mathHtml[segment.value]?.label ?? segment.value;
          if (segment.type === "link" || segment.type === "glossary")
            return segment.text;
          return segment.value;
        })
        .join(""),
    )
    .join(" ");
}

export const logMissingPortableTextComponents: MissingComponentHandler = (
  message,
  options,
) => {
  console.log(message, {
    type: options.type,
    nodeType: options.nodeType,
  });
};
