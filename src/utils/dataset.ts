export function getDataset() {
  const value = process.env.DATASET ?? "staging";
  if (!["staging", "production"].includes(value)) {
    throw new Error(`Invalid DATASET: ${value}`);
  }
  return value as "staging" | "production";
}
