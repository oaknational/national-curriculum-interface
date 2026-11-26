import { ZodObject } from "zod";

import {
  ContentDescriptor,
  Glossary,
  Strand,
  SubContentDescriptor,
  Subject,
  SubStrand,
  SubSubject,
} from "@/schemas";
import { ContentDescriptorSchema } from "@/schemas/ContentDescriptor";
import { GlossarySchema } from "@/schemas/Glossary";
import { StrandSchema } from "@/schemas/Strand";
import { SubContentDescriptorSchema } from "@/schemas/SubContentDescriptor";
import { SubjectSchema } from "@/schemas/Subject";
import { SubStrandSchema } from "@/schemas/SubStrand";
import { SubSubjectSchema } from "@/schemas/SubSubject";

export type Store = {
  subject: Subject[];
  subsubject: SubSubject[];
  strand: Strand[];
  substrand: SubStrand[];
  contentdescriptor: ContentDescriptor[];
  subcontentdescriptor: SubContentDescriptor[];
  glossary: Glossary[];
};

export const schemas: Record<StoreKey, ZodObject> = {
  subject: SubjectSchema,
  subsubject: SubSubjectSchema,
  strand: StrandSchema,
  substrand: SubStrandSchema,
  contentdescriptor: ContentDescriptorSchema,
  subcontentdescriptor: SubContentDescriptorSchema,
  glossary: GlossarySchema,
};

export type StoreKey = keyof Store;

/** Glossary terms have no slug, so they can only be listed, never fetched one by one. */
export type SluggedStoreKey = Exclude<StoreKey, "glossary">;

export const storeKeys = [
  "subject",
  "subsubject",
  "strand",
  "substrand",
  "contentdescriptor",
  "subcontentdescriptor",
  "glossary",
] as const;
