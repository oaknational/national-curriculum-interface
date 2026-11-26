import { fixtureContentDescriptor } from "@/fixtures/builders/contentDescriptor";
import { fixtureSubContentDescriptor } from "@/fixtures/builders/subContentDescriptor";
import { fixtureSubStrand } from "@/fixtures/builders/subStrand";

export const subStrandWithoutDescrption = fixtureSubStrand(
  {
    slug: "test",
    statement: "Pupils should be taught about...",
  },
  {
    strandSlug: "test",
  },
);

export const subStrandWithDescrption = fixtureSubStrand(
  {
    slug: "test",
    description: "test description",
    statement: "Pupils should be taught how to/about...",
  },
  {
    strandSlug: "test",
  },
);

export const subStrandWithoutStatement = fixtureSubStrand(
  {
    slug: "test",
  },
  {
    strandSlug: "test",
  },
);

export const subStrandWithPhonicsStatement = fixtureSubStrand(
  {
    slug: "test",
    description: "test description",
    statement: "Pupils should be taught about...",
  },
  {
    strandSlug: "test",
  },
);

const SCIENCES = ["biology", "chemistry", "physics"];

/** Delivered by every sub-subject of a strand shared across the sciences. */
export const subStrandDeliveredAcrossTheSciences = fixtureSubStrand(
  {
    slug: "test",
    description: "test description",
    statement: "Pupils should be taught how to/about...",
  },
  {
    strandSlug: "test",
    deliverySubjectSlugs: SCIENCES,
    strandDeliverySubjectSlugs: SCIENCES,
  },
);

/** Delivered by one sub-subject of a strand shared across the sciences. */
export const subStrandDeliveredWithinBiology = fixtureSubStrand(
  {
    slug: "test",
    description: "test description",
    statement: "Pupils should be taught how to/about...",
  },
  {
    strandSlug: "test",
    deliverySubjectSlugs: ["biology"],
    strandDeliverySubjectSlugs: SCIENCES,
  },
);

/** Delivered by the single sub-subject of an unshared strand. */
export const subStrandOfBiologyOnlyStrand = fixtureSubStrand(
  {
    slug: "test",
    description: "test description",
    statement: "Pupils should be taught how to/about...",
  },
  {
    strandSlug: "test",
    deliverySubjectSlugs: ["biology"],
    strandDeliverySubjectSlugs: ["biology"],
  },
);

export const duplicateSubStrand = fixtureSubStrand(
  {
    slug: "test",
    description: "test description",
    statement: "Pupils should be taught how to/about...",
    duplicatesStrand: true,
  },
  {
    strandSlug: "test",
  },
);

export const duplicateSubStrandContentDescriptors = [
  fixtureContentDescriptor(
    { slug: "duplicate-cd", connector: "how to" },
    {
      subStrandSlug: "test",
    },
  ),
];

export const contentDescriptors = [
  fixtureContentDescriptor(
    { slug: "cd1", connector: "how to" },
    {
      subStrandSlug: "test",
    },
  ),
  fixtureContentDescriptor(
    { slug: "cd2", connector: "about" },
    {
      subStrandSlug: "test",
    },
  ),
  fixtureContentDescriptor(
    { slug: "cd3", connector: "about" },
    {
      subStrandSlug: "test",
    },
  ),
];

export const subContentDescriptors = [
  fixtureSubContentDescriptor(
    { slug: "subCd1" },
    {
      contentDescriptorSlug: "cd1",
    },
  ),
  fixtureSubContentDescriptor(
    {
      slug: "subCd2",
      supporting_guidance: "testing",
    },
    {
      contentDescriptorSlug: "cd2",
    },
  ),
  fixtureSubContentDescriptor(
    { slug: "subCd3" },
    {
      contentDescriptorSlug: "cd2",
    },
  ),
  fixtureSubContentDescriptor(
    {
      slug: "subCd4",
      supporting_guidance: "testing",
    },
    {
      contentDescriptorSlug: "cd3",
    },
  ),
];

export const wordListContentDescriptors = [
  fixtureContentDescriptor(
    { slug: "greetings", name: "Greetings", type: "word-list" },
    { subStrandSlug: "test" },
  ),
];

export const wordListSubContentDescriptors = [
  fixtureSubContentDescriptor(
    {
      slug: "hello-hi",
      name: "Hello/Hi!",
      // French, Spanish, German - the vocabulary list's fixed order.
      supporting_guidance: ["Bonjour! Salut!", "¡Hola!", "Hallo!"],
    },
    { contentDescriptorSlug: "greetings" },
  ),
];

export const phonemeContentDescriptors = [
  fixtureContentDescriptor(
    {
      slug: "phoneme-i",
      name: "/i/\nSynthetic phonics row 1. The cells contain invented display values, not pronunciation guidance.",
      type: "phoneme",
      keystage: "ks2&ks3",
      languageVariants: [
        {
          language: "french",
          graphemes: "i, î, y",
          examples: "demo-french-1a, demo-french-1b",
        },
      ],
    },
    { subStrandSlug: "test" },
  ),
];
