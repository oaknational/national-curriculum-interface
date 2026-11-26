import z from "zod";

export const SubjectSchema = z.object({
  _id: z.string(),
  slug: z.string(),
  name: z.string(),
});

export type Subject = z.infer<typeof SubjectSchema>;
