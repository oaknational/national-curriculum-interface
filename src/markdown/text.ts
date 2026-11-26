/** Escape authored prose while retaining the LaTeX inside maths delimiters. */
function escapeText(text: string): string {
  return (
    text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/([\\`*_{}\[\]()#+!|~$\-])/g, "\\$1")
      // A full stop only needs escaping when it would create an ordered list.
      .replace(/^([ \t]*\d{1,9})\.(?=\s|$)/gm, "$1\\.")
  );
}

export function markdownLink(label: string, href: string): string {
  // Authored links may be relative to the website. Markdown is served below
  // /markdown, so resolve them against the website root, not this document.
  const base = new URL("https://curriculum.invalid/");
  let url: URL;
  try {
    url = new URL(href, base);
  } catch {
    return escapeText(label);
  }
  if (!["http:", "https:", "mailto:"].includes(url.protocol)) {
    return escapeText(label);
  }
  const target =
    url.origin === base.origin
      ? `${url.pathname}${url.search}${url.hash}`
      : url.href;
  return `[${escapeText(label)}](<${target.replace(/>/g, "%3E")}>)`;
}

function prose(
  text: string,
  previousInline: boolean,
  nextInline: boolean,
): string {
  const lines = escapeText(text).replace(/\r\n?/g, "\n").split("\n");
  let result = lines
    .map((line, index) =>
      line.trim() && lines[index + 1]?.trim() ? `${line.trimEnd()}  ` : line,
    )
    .join("\n");
  if (previousInline && lines[0] === "" && lines[1]?.trim())
    result = `  ${result}`;
  if (nextInline && lines.at(-1) === "" && lines.at(-2)?.trim()) {
    result = `${result.slice(0, -1).trimEnd()}  \n`;
  }
  return result;
}

export function markdownText(
  text: string,
  { inlineMath = false }: { inlineMath?: boolean } = {},
): string {
  // Match maths before escaping prose, including multiline formulae. Recovering
  // TeX from rendered MathML/SVG loses information and is deliberately avoided.
  const token =
    /(\$\$(?:[^$]|\$(?!\$))*\$\$)|<a\s+href="([^"]+)">([\s\S]*?)<\/a>/g;
  let output = "";
  let cursor = 0;
  let previousInline = false;
  for (const match of text.matchAll(token)) {
    const math = match[1];
    const end = match.index + match[0].length;
    let value: string;
    let inline = true;
    if (math) {
      const body = math.slice(2, -2).trim();
      const lineStart = text.lastIndexOf("\n", match.index - 1) + 1;
      const nextLine = text.indexOf("\n", end);
      const standalone =
        !text.slice(lineStart, match.index).trim() &&
        !text.slice(end, nextLine < 0 ? text.length : nextLine).trim();
      const multiline = /[\r\n]/.test(body);
      inline = !multiline && (inlineMath || !standalone);
      // VS Code requires a non-word boundary around inline dollars. Invisible
      // HTML comments keep suffixes such as a fraction's plural "s" attached
      // visually without changing either the TeX or the surrounding prose.
      const before = /[\w\\$]/.test(text.charAt(match.index - 1))
        ? "<!-- -->"
        : "";
      const after = /\w/.test(text.charAt(end)) ? "<!-- -->" : "";
      value = inline
        ? `${before}$${body}$${after}`
        : `${standalone ? "" : "\n\n"}$$\n${body}\n$$${standalone ? "" : "\n\n"}`;
    } else {
      value = markdownLink(match[3] ?? "", match[2] ?? "");
    }
    output += prose(text.slice(cursor, match.index), previousInline, inline);
    output += value;
    cursor = match.index + match[0].length;
    previousInline = inline;
  }
  return output + prose(text.slice(cursor), previousInline, false);
}

export function entries(value: string | string[] | null | undefined): string[] {
  return (typeof value === "string" ? [value] : (value ?? [])).filter((entry) =>
    entry.trim(),
  );
}

export function bullet(text: string): string {
  // Indent continuation lines so guidance, child lists and multiline TeX stay
  // in the item. Trim leading spaces, which would push them out in CommonMark.
  return `- ${text.trim().replace(/\n/g, "\n  ")}`;
}

export function blocks(
  ...parts: (string | undefined | null | false)[]
): string {
  return parts
    .filter((part) => typeof part === "string" && part.trim())
    .join("\n\n");
}

export function textSection(title: string, value: string | undefined): string {
  return value?.trim()
    ? `## ${markdownText(title)}\n\n${markdownText(value)}`
    : "";
}
