import z from "zod";

// Disciplinary practices any sub-subject can carry, shown on the overview.
// Lenient defaults so an incomplete object can't fail the parse.
export const SubjectPracticesSchema = z.object({
  title: z.string().default(""),
  intro: z.string().optional(),
  practices: z
    .array(
      z.object({
        name: z.string(),
        statements: z.array(z.string()).default([]),
      }),
    )
    .default([]),
  notes: z.string().optional(),
});

export type SubjectPractices = z.infer<typeof SubjectPracticesSchema>;

export const SubSubjectSchema = z.object({
  _id: z.string(),
  slug: z.string(),
  _subjectId: z.string().optional().nullable(),
  name: z.string(),
  rationale: z.string().default(""),
  aims: z.array(z.string()).default([]),
  //only used in mathematics
  tools_and_datasets: z.string().optional().default(""),
  subject_practices: SubjectPracticesSchema.optional(),
  ks1_description: z
    .string()
    .nullish()
    .transform((value) => value ?? ""),
  ks2_description: z
    .string()
    .nullish()
    .transform((value) => value ?? ""),
  ks3_description: z
    .string()
    .nullish()
    .transform((value) => value ?? ""),
  // no ks4 cooking and nutrition
  ks4_description: z
    .string()
    .nullish()
    .transform((value) => value ?? ""),
});

export type SubSubject = z.infer<typeof SubSubjectSchema>;
