import z from "zod";

import {
  ContentDescriptorTypeSchema,
  KeyStageSchema,
  LanguageVariantSchema,
  YearGroupSchema,
} from "@/schemas/ContentDescriptor";
import { SubContentDescriptorTypeSchema } from "@/schemas/SubContentDescriptor";
import { GlossarySchema } from "@/schemas/Glossary";
import { SubjectPracticesSchema } from "@/schemas/SubSubject";

/**
 * Validate raw snapshot records and transform them into the application's Store
 * shapes. These schemas normalise field names, key-stage and year-group coverage,
 * descriptions and ordered guidance for use by the interface.
 */

const KEY_STAGE_SLUG_TO_ATOM: Record<string, string> = {
  "key-stage-1": "ks1",
  "key-stage-2": "ks2",
  "key-stage-3": "ks3",
  "key-stage-4": "ks4",
};

// A combined atom ("ks1&ks2") is category identity in routes and filters, so
// an unexpected coverage set must fail the parse rather than silently mint a
// new atom - KeyStageSchema is the closed list the app understands.
function combineKeyStages(slugs: string[]) {
  const atoms = slugs.map((slug) => {
    const atom = KEY_STAGE_SLUG_TO_ATOM[slug];
    if (!atom) throw new Error(`unknown key stage slug: ${slug}`);
    return atom;
  });
  atoms.sort((a, b) => Number(a.slice(2)) - Number(b.slice(2)));
  return KeyStageSchema.parse(atoms.join("&"));
}

function combineYearGroups(slugs: string[]) {
  if (slugs.length === 0) return undefined;
  const years = slugs.map((slug) => {
    const year = Number(slug.split("-")[1]);
    if (!Number.isInteger(year)) {
      throw new Error(`unknown year group slug: ${slug}`);
    }
    return year;
  });
  years.sort((a, b) => a - b);
  return YearGroupSchema.parse(`year${years.join("&")}`);
}

// Guidance rows arrive ordered by index; the split is presentation policy.
const GuidanceSchema = z.object({
  title: z.string(),
  type: z.string(),
});

function splitGuidances(guidances: z.infer<typeof GuidanceSchema>[]) {
  return {
    supporting_guidance: guidances
      .filter((guidance) => guidance.type !== "example")
      .map((guidance) => guidance.title),
    examples: guidances
      .filter((guidance) => guidance.type === "example")
      .map((guidance) => guidance.title),
  };
}

// Map snapshot types to the type vocabulary used by the Store.
const CD_TYPE_TO_SANITY: Record<string, string> = {
  group: "content-descriptor",
  "group-single": "content-descriptor",
  "word-list": "word-list",
  higher: "higher",
  "choice-set": "choice-set",
};

const SCD_TYPE_TO_SANITY: Record<string, string> = {
  content: "sub-content-descriptor",
  single: "single",
  higher: "higher",
  choice: "choice",
  word: "word",
};

export const ContractSubjectSchema = z
  .object({
    id: z.string(),
    slug: z.string(),
    title: z.string(),
  })
  .transform((c) => ({ _id: c.id, slug: c.slug, name: c.title }));

export const ContractSubSubjectSchema = z
  .object({
    id: z.string(),
    slug: z.string(),
    title: z.string(),
    subjectGroupId: z.string(),
    rationale: z.string(),
    toolsAndDatasets: z.string().nullable(),
    subjectPractices: SubjectPracticesSchema.nullish(),
    aims: z.array(z.object({ title: z.string() })),
    descriptions: z.record(z.string(), z.string().nullable()),
  })
  .transform((c) => ({
    _id: c.id,
    slug: c.slug,
    name: c.title,
    _subjectId: c.subjectGroupId,
    rationale: c.rationale,
    aims: c.aims.map((aim) => aim.title),
    tools_and_datasets: c.toolsAndDatasets ?? "",
    subject_practices: c.subjectPractices ?? undefined,
    ks1_description: c.descriptions["key-stage-1"] ?? "",
    ks2_description: c.descriptions["key-stage-2"] ?? "",
    ks3_description: c.descriptions["key-stage-3"] ?? "",
    ks4_description: c.descriptions["key-stage-4"] ?? "",
  }));

export const ContractStrandSchema = z
  .object({
    id: z.string(),
    slug: z.string(),
    title: z.string(),
    description: z.string(),
    deliverySubjectIds: z.array(z.string()),
  })
  .transform((c) => ({
    _id: c.id,
    slug: c.slug,
    name: c.title,
    description: c.description,
    // A strand may be delivered by several sub-subjects; the first stands in
    // as the single parent.
    _subSubjectId: c.deliverySubjectIds[0] ?? null,
    deliverySubjectIds: c.deliverySubjectIds,
  }));

export const ContractSubStrandSchema = z
  .object({
    id: z.string(),
    slug: z.string(),
    title: z.string(),
    description: z.string().nullable(),
    stem: z.string().nullable(),
    statement: z.string().nullable().optional(),
    strandId: z.string(),
    duplicatesStrand: z.boolean().optional(),
    deliverySubjectIds: z.array(z.string()).optional(),
  })
  .transform((c) => ({
    _id: c.id,
    slug: c.slug,
    name: c.title,
    description: c.description ?? undefined,
    stem: c.stem,
    statement: c.statement,
    _strandId: c.strandId,
    duplicatesStrand: c.duplicatesStrand ?? false,
    deliverySubjectIds: c.deliverySubjectIds,
  }));

export const ContractContentDescriptorSchema = z
  .object({
    id: z.string(),
    slug: z.string(),
    title: z.string(),
    type: z.string(),
    connector: z.string().nullable(),
    substrandId: z.string(),
    keystages: z.array(z.string()).min(1),
    yeargroups: z.array(z.string()),
    guidances: z.array(GuidanceSchema),
    languageVariants: z.array(LanguageVariantSchema).default([]),
  })
  .transform((c) => ({
    _id: c.id,
    slug: c.slug,
    name: c.title,
    type: ContentDescriptorTypeSchema.parse(
      CD_TYPE_TO_SANITY[c.type] ?? c.type,
    ),
    connector: c.connector,
    _subStrandId: c.substrandId,
    keystage: combineKeyStages(c.keystages),
    yeargroup: combineYearGroups(c.yeargroups),
    ...splitGuidances(c.guidances),
    ...(c.languageVariants.length > 0 && {
      languageVariants: c.languageVariants,
    }),
  }));

export const ContractSubContentDescriptorSchema = z
  .object({
    id: z.string(),
    slug: z.string(),
    title: z.string(),
    type: z.string(),
    connector: z.string().nullable(),
    contentDescriptorId: z.string(),
    guidances: z.array(GuidanceSchema),
  })
  .transform((c) => ({
    _id: c.id,
    slug: c.slug,
    name: c.title,
    type: SubContentDescriptorTypeSchema.parse(
      SCD_TYPE_TO_SANITY[c.type] ?? c.type,
    ),
    connector: c.connector,
    _contentDescriptorId: c.contentDescriptorId,
    ...splitGuidances(c.guidances),
  }));

export const ContractGlossarySchema = GlossarySchema.extend({
  id: z.string(),
}).transform(({ id: _id, ...glossary }) => glossary);

export const contractSchemas = {
  glossary: ContractGlossarySchema,
  subject: ContractSubjectSchema,
  subsubject: ContractSubSubjectSchema,
  strand: ContractStrandSchema,
  substrand: ContractSubStrandSchema,
  contentdescriptor: ContractContentDescriptorSchema,
  subcontentdescriptor: ContractSubContentDescriptorSchema,
} as const;
