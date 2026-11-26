import z from "zod";

export const ContentDescriptorTypeSchema = z.enum([
  "content-descriptor",
  "word-list",
  "higher",
  "history-choice-set",
  "group-single",
  "group",
  "choice-set",
  "phoneme",
]);

export const KeyStageSchema = z.enum([
  "ks1",
  "ks2",
  "ks3",
  "ks4",
  "ks1&ks2",
  "ks2&ks3",
  "ks3&ks4",
]);

export const YearGroupSchema = z.enum([
  "year1",
  "year2",
  "year3",
  "year4",
  "year5",
  "year6",
  "year1&2",
  "year3&4",
  "year4&5",
  "year5&6",
]);

export const ExamplesSchema = z
  .union([z.string(), z.array(z.string())])
  .optional()
  .nullable();

export const LanguageSchema = z.enum(["french", "spanish", "german"]);

// How one language spells a phoneme: its graphemes, then example words.
export const LanguageVariantSchema = z.object({
  language: LanguageSchema,
  graphemes: z.string(),
  examples: ExamplesSchema,
});

export const ContentDescriptorSchema = z.object({
  _id: z.string(),
  slug: z.string(),
  _subStrandId: z.string().optional(),
  name: z.string(),
  // how the statement joins the stem "Pupils should be taught ___ <name>". Optional
  // because it is only set where a connector was written into the name.
  connector: z.string().optional().nullable(),
  type: ContentDescriptorTypeSchema,
  keystage: KeyStageSchema,
  yeargroup: YearGroupSchema.optional(),
  // usually an array; string is the older shape
  supporting_guidance: z
    .union([z.string(), z.array(z.string())])
    .optional()
    .nullable(),
  examples: ExamplesSchema,
  languageVariants: z.array(LanguageVariantSchema).optional(),
  subcontentdescriptors: z.array(z.object({ _ref: z.string() })).optional(),
});

export type ContentDescriptorType = z.infer<typeof ContentDescriptorTypeSchema>;
export type KeyStage = z.infer<typeof KeyStageSchema>;
export type YearGroup = z.infer<typeof YearGroupSchema>;
export type ContentDescriptor = z.infer<typeof ContentDescriptorSchema>;
export type Language = z.infer<typeof LanguageSchema>;
export type LanguageVariant = z.infer<typeof LanguageVariantSchema>;
