export function isPhoneme(descriptor: { type: string }): boolean {
  return descriptor.type === "phoneme";
}

/**
 * A phoneme's name holds its IPA symbol on the first line and its
 * non-statutory description on the rest. Authored names can carry stray
 * whitespace around the symbol ("/i:/ "), so both parts are trimmed.
 */
export function splitPhonemeName(name: string): {
  symbol: string;
  description: string;
} {
  const [symbol = "", ...descriptionLines] = name.split(/\r?\n/);
  return {
    symbol: symbol.trim(),
    description: descriptionLines.join("\n").trim(),
  };
}
