import z from "zod";

export const StrandSchema = z.object({
  _id: z.string(),
  slug: z.string(),
  _subSubjectId: z.string().optional().nullable(),
  name: z.string(),
  description: z.string().optional(),
  // Every sub-subject delivering the strand
  deliverySubjectIds: z.array(z.string()),
});

export type Strand = z.infer<typeof StrandSchema>;
