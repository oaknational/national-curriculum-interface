export type StemSegment =
  | { type: "text"; value: string }
  | { type: "math"; value: string }
  | { type: "link"; text: string; href: string }
  | { type: "glossary"; text: string; term: string };

export type StemLine = StemSegment[];

// Matches either a math token or an anchor tag; one pass keeps them in source order.
const STEM_TOKEN =
  /(\$\$(?:[^$]|\$[^$])*\$\$)|<a\s+href="([^"]+)">([\s\S]*?)<\/a>/g;

function parseLine(line: string): StemLine {
  const segments: StemLine = [];

  let cursor = 0;

  for (const match of line.matchAll(STEM_TOKEN)) {
    const index = match.index;
    if (index > cursor) {
      segments.push({ type: "text", value: line.slice(cursor, index) });
    }

    const [token, math, href, linkText] = match;

    if (math) {
      segments.push({ type: "math", value: math });
    } else if (href && linkText !== undefined) {
      segments.push({ type: "link", href, text: linkText });
    }

    cursor = index + token.length;
  }

  if (cursor < line.length) {
    segments.push({ type: "text", value: line.slice(cursor) });
  }

  return segments;
}

export function parseStem(text: string): StemLine[] {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map(parseLine);
}
