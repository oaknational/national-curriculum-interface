import z from "zod";

export const SubStrandSchema = z.object({
  _id: z.string(),
  slug: z.string(),
  _strandId: z.string().nullable().optional(),
  name: z.string(),
  description: z.string().optional().nullable(),
  progression_ks1: z.string().optional(),
  progression_ks2: z.string().optional(),
  progression_ks3: z.string().optional(),
  progression_ks4: z.string().optional(),
  contentdescriptors: z.array(z.object({ _ref: z.string() })).optional(),
  stem: z.string().nullable().optional(),
  statement: z.string().nullable().optional(),
  duplicatesStrand: z.boolean().optional().default(false),
  deliverySubjectIds: z.array(z.string()).optional(),
});

export type SubStrand = z.infer<typeof SubStrandSchema>;
