import { stemToLabel, type MathHtmlMap } from "@/utils/portableText";

/**
 * `connector` joins the name to the stem ("Pupils should be taught ___ <name>").
 * Most descriptors have none, so the name is the whole statement.
 */
export function statementOf(descriptor: {
  connector?: string | null;
  name: string;
}) {
  return descriptor.connector
    ? `${descriptor.connector} ${descriptor.name}`
    : descriptor.name;
}

/** The full statement as one line of plain text, with markup removed. */
export function statementLabel(
  descriptor: { connector?: string | null; name: string },
  mathHtml: MathHtmlMap = {},
) {
  return stemToLabel(statementOf(descriptor), mathHtml);
}

export function isHigherDescriptor(descriptor: { type: string }): boolean {
  return descriptor.type === "higher";
}

/**
 * A descriptor whose children are a non-statutory menu teachers choose from
 * (history's substantive knowledge). Type is "choice-set" or "history-choice-set".
 */
export function isChoiceSetDescriptor(descriptor: { type: string }): boolean {
  return (
    descriptor.type === "choice-set" || descriptor.type === "history-choice-set"
  );
}

/**
 * Normalises `supporting_guidance` and `examples` (array or string). Returns null
 * when empty, since `[]` is truthy.
 */
export function nonStatutoryText(
  value: string | string[] | null | undefined,
): string | null {
  const entries = typeof value === "string" ? [value] : (value ?? []);
  const text = entries.filter(Boolean).join("\n");
  return text.trim() ? text : null;
}
