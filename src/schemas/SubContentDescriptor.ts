import z from "zod";

export const SubContentDescriptorTypeSchema = z.enum([
  "sub-content-descriptor",
  "higher",
  "content",
  "single",
  "choice",
  "word",
]);

export const SubContentDescriptorSchema = z.object({
  _id: z.string(),
  slug: z.string(),
  _contentDescriptorId: z.string(),
  name: z.string(),
  // how the statement joins the stem "Pupils should be taught ___ <name>". Optional
  // because it is only set where a connector was written into the name.
  connector: z.string().optional().nullable(),
  type: SubContentDescriptorTypeSchema,
  // usually an array; string is the older shape.
  // Under a `word-list` content descriptor this array is the lemma's vocabulary list -
  // one entry per language, ordered French, Spanish, German (see WordList).
  supporting_guidance: z
    .union([z.string(), z.array(z.string())])
    .optional()
    .nullable(),
  // typed like supporting_guidance, ready to become repeatable
  examples: z
    .union([z.string(), z.array(z.string())])
    .optional()
    .nullable(),
});

export type SubContentDescriptorType = z.infer<
  typeof SubContentDescriptorTypeSchema
>;
export type SubContentDescriptor = z.infer<typeof SubContentDescriptorSchema>;
