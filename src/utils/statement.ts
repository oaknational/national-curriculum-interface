export const DEFAULT_STEM = "Pupils should be taught";

export function composeStatement(
  stem: string | null | undefined,
  descriptors: { connector?: string | null }[],
): string | null {
  const present = new Set(
    descriptors
      .map((descriptor) => descriptor.connector)
      .filter((connector): connector is string => Boolean(connector)),
  );

  const trimmedStem = stem?.trim() || DEFAULT_STEM;

  if (present.size === 0) {
    return trimmedStem === DEFAULT_STEM ? null : trimmedStem;
  }

  const lead = present.has("to")
    ? "to"
    : present.has("how to")
      ? "how to"
      : null;
  const parts = [lead, present.has("about") ? "about" : null].filter(
    (part): part is string => Boolean(part),
  );

  return `${trimmedStem} ${parts.join("/")}`;
}

/**
 * A sub-strand with its statement recomposed from only the descriptors a particular
 * view shows it - a single key stage's, say, or one section of a page - rather than
 * its whole-sub-strand field, which would blend in other views' connectors.
 */
export function subStrandWithComposedStatement<
  T extends { _id: string; stem?: string | null },
>(
  subStrand: T,
  descriptors: { _subStrandId?: string; connector?: string | null }[],
): T & { statement: string | null } {
  const subStrandDescriptors = descriptors.filter(
    (descriptor) => descriptor._subStrandId === subStrand._id,
  );
  return {
    ...subStrand,
    statement: composeStatement(subStrand.stem, subStrandDescriptors),
  };
}

const ELLIPSIS = "...";

/**
 * Adds an ellipsis when descriptors have a connector ("Pupils should be taught to…").
 * Otherwise, like RSHE's "Curriculum content:", the stem is shown as is.
 */
export function withEllipsis(
  statement: string,
  descriptors: { connector?: string | null }[],
): string {
  if (!descriptors.some((descriptor) => descriptor.connector)) return statement;
  if (statement.endsWith(ELLIPSIS)) return statement;

  return `${statement}${ELLIPSIS}`;
}
