import z from "zod";

export const GlossarySchema = z.object({
  name: z.string(),
  description: z.string(),
  examples: z.array(z.string()).default([]),
  subjectId: z.string(),
});

export type Glossary = z.infer<typeof GlossarySchema>;
