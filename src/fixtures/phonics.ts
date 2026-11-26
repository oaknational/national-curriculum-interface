import type { LanguageVariant } from "@/schemas";

/**
 * Languages phonics fixtures for the mock backend (`basic.ts`).
 *
 * Each content descriptor is one phoneme - its IPA symbol on the first line of
 * the name and a synthetic description beneath. Language cells contain invented
 * display values, not spellings or pronunciation guidance.
 */

// One table per sub-strand.
export const phonicsSubStrandDefs = [
  { slug: "vowels", name: "Vowels" },
  { slug: "consonants", name: "Consonants" },
  { slug: "semi-vowels", name: "Semi-vowels" },
  { slug: "german-diphthongs", name: "German diphthongs" },
  { slug: "spanish-diphthongs", name: "Spanish diphthongs" },
];

type PhonemeDef = {
  subStrandSlug: string;
  slug: string;
  name: string;
  variants: LanguageVariant[];
};

export const phonemeDefs: PhonemeDef[] = [
  {
    subStrandSlug: "vowels",
    slug: "phoneme-i",
    name: "/i/\nSynthetic phonics row 1. The cells contain invented display values, not pronunciation guidance.",
    variants: [
      {
        language: "french",
        graphemes: "fr-é-1",
        examples: "demo-french-1a, demo-french-1b",
      },
      {
        language: "spanish",
        graphemes: "es-ñ-1",
        examples: "demo-spanish-1a, demo-spanish-1b",
      },
      { language: "german", graphemes: "not used in German" },
    ],
  },
  {
    subStrandSlug: "vowels",
    slug: "phoneme-long-i",
    // A trailing space exercises symbol trimming.
    name: "/i:/ \nSynthetic phonics row 2. The cells contain invented display values, not pronunciation guidance.",
    variants: [
      { language: "french", graphemes: "not used in French" },
      { language: "spanish", graphemes: "not used in Spanish" },
      {
        language: "german",
        graphemes: "de-ü-2",
        examples: "demo-german-2a, demo-german-2b",
      },
    ],
  },
  {
    subStrandSlug: "vowels",
    slug: "phoneme-near-close-i",
    name: "/ɪ/\nSynthetic phonics row 3. The cells contain invented display values, not pronunciation guidance.",
    variants: [
      { language: "french", graphemes: "not used in French" },
      { language: "spanish", graphemes: "not used in Spanish" },
      {
        language: "german",
        graphemes: "de-ü-3",
        examples: "demo-german-3a, demo-german-3b",
      },
    ],
  },
  {
    subStrandSlug: "vowels",
    slug: "phoneme-y",
    name: "/y/\nSynthetic phonics row 4. The cells contain invented display values, not pronunciation guidance.",
    variants: [
      {
        language: "french",
        graphemes: "fr-é-4",
        examples: "demo-french-4a, demo-french-4b",
      },
      { language: "spanish", graphemes: "not used in Spanish" },
      {
        language: "german",
        graphemes: "de-ü-4",
        examples: "demo-german-4a, demo-german-4b",
      },
    ],
  },
  {
    subStrandSlug: "vowels",
    slug: "phoneme-long-y",
    name: "/y:/\nSynthetic phonics row 5. The cells contain invented display values, not pronunciation guidance.",
    variants: [
      { language: "french", graphemes: "not used in French" },
      { language: "spanish", graphemes: "not used in Spanish" },
      {
        language: "german",
        graphemes: "de-ü-5",
        examples: "demo-german-5a, demo-german-5b",
      },
    ],
  },
  {
    subStrandSlug: "vowels",
    slug: "phoneme-u",
    name: "/u/\nSynthetic phonics row 6. The cells contain invented display values, not pronunciation guidance.",
    variants: [
      {
        language: "french",
        graphemes: "fr-é-6",
        examples: "demo-french-6a, demo-french-6b",
      },
      {
        language: "spanish",
        graphemes: "es-ñ-6",
        examples: "demo-spanish-6a, demo-spanish-6b",
      },
      { language: "german", graphemes: "not used in German" },
    ],
  },
  {
    subStrandSlug: "vowels",
    slug: "phoneme-long-u",
    name: "/u:/\nSynthetic phonics row 7. The cells contain invented display values, not pronunciation guidance.",
    variants: [
      { language: "french", graphemes: "not used in French" },
      { language: "spanish", graphemes: "not used in Spanish" },
      {
        language: "german",
        graphemes: "de-ü-7",
        examples: "demo-german-7a, demo-german-7b",
      },
    ],
  },
  {
    subStrandSlug: "vowels",
    slug: "phoneme-near-close-u",
    name: "/ʊ/\nSynthetic phonics row 8. The cells contain invented display values, not pronunciation guidance.",
    variants: [
      { language: "french", graphemes: "not used in French" },
      { language: "spanish", graphemes: "not used in Spanish" },
      {
        language: "german",
        graphemes: "de-ü-8",
        examples: "demo-german-8a, demo-german-8b",
      },
    ],
  },
  {
    subStrandSlug: "consonants",
    slug: "phoneme-trilled-r",
    name: "/r/\nSynthetic phonics row 9. The cells contain invented display values, not pronunciation guidance.",
    variants: [
      { language: "french", graphemes: "not used in French" },
      {
        language: "spanish",
        graphemes: "es-ñ-9",
        examples: "demo-spanish-9a, demo-spanish-9b",
      },
      { language: "german", graphemes: "not used in German" },
    ],
  },
  {
    subStrandSlug: "consonants",
    slug: "phoneme-velar-fricative",
    name: "/x/\nSynthetic phonics row 10. The cells contain invented display values, not pronunciation guidance.",
    variants: [
      { language: "french", graphemes: "not used in French" },
      {
        language: "spanish",
        graphemes: "es-ñ-10",
        examples: "demo-spanish-10a, demo-spanish-10b",
      },
      {
        language: "german",
        graphemes: "de-ü-10",
        examples: "demo-german-10a, demo-german-10b",
      },
    ],
  },
  {
    // No German variant at all: the table generates "not used in German".
    subStrandSlug: "consonants",
    slug: "phoneme-palatal-nasal",
    name: "/ɲ/\nSynthetic phonics row 11. The cells contain invented display values, not pronunciation guidance.",
    variants: [
      {
        language: "french",
        graphemes: "fr-é-11",
        examples: "demo-french-11a, demo-french-11b",
      },
      {
        language: "spanish",
        graphemes: "es-ñ-11",
        examples: "demo-spanish-11a, demo-spanish-11b",
      },
    ],
  },
  {
    subStrandSlug: "semi-vowels",
    slug: "phoneme-yod",
    name: "/j/\nSynthetic phonics row 12. The cells contain invented display values, not pronunciation guidance.",
    variants: [
      {
        language: "french",
        graphemes: "fr-é-12",
        examples: "demo-french-12a, demo-french-12b",
      },
      {
        language: "spanish",
        graphemes: "es-ñ-12",
        examples: "demo-spanish-12a, demo-spanish-12b",
      },
      {
        language: "german",
        graphemes: "de-ü-12",
        examples: "demo-german-12a, demo-german-12b",
      },
    ],
  },
  {
    subStrandSlug: "semi-vowels",
    slug: "phoneme-w",
    name: "/w/\nSynthetic phonics row 13. The cells contain invented display values, not pronunciation guidance.",
    variants: [
      {
        language: "french",
        graphemes: "fr-é-13",
        examples: "demo-french-13a, demo-french-13b",
      },
      { language: "spanish", graphemes: "not used in Spanish" },
      { language: "german", graphemes: "not used in German" },
    ],
  },
  {
    subStrandSlug: "semi-vowels",
    slug: "phoneme-labial-palatal",
    name: "/ɥ/\nSynthetic phonics row 14. The cells contain invented display values, not pronunciation guidance.",
    variants: [
      {
        language: "french",
        graphemes: "fr-é-14",
        examples: "demo-french-14a, demo-french-14b",
      },
      { language: "spanish", graphemes: "not used in Spanish" },
      { language: "german", graphemes: "not used in German" },
    ],
  },
  {
    subStrandSlug: "german-diphthongs",
    slug: "phoneme-german-ai",
    name: "/aɪ/\nSynthetic phonics row 15. The cells contain invented display values, not pronunciation guidance.",
    variants: [
      {
        language: "german",
        graphemes: "de-ü-15",
        examples: "demo-german-15a, demo-german-15b",
      },
    ],
  },
  {
    subStrandSlug: "german-diphthongs",
    slug: "phoneme-german-au",
    name: "/aʊ/\nSynthetic phonics row 16. The cells contain invented display values, not pronunciation guidance.",
    variants: [
      {
        language: "german",
        graphemes: "de-ü-16",
        examples: "demo-german-16a, demo-german-16b",
      },
    ],
  },
  {
    subStrandSlug: "spanish-diphthongs",
    slug: "phoneme-spanish-ai",
    name: "/ai/\nSynthetic phonics row 17. The cells contain invented display values, not pronunciation guidance.",
    variants: [
      {
        language: "spanish",
        graphemes: "es-ñ-17",
        examples: "demo-spanish-17a, demo-spanish-17b",
      },
    ],
  },
  {
    subStrandSlug: "spanish-diphthongs",
    slug: "phoneme-spanish-ue",
    name: "/ue/\nSynthetic phonics row 18. The cells contain invented display values, not pronunciation guidance.",
    variants: [
      {
        language: "spanish",
        graphemes: "es-ñ-18",
        examples: "demo-spanish-18a, demo-spanish-18b",
      },
    ],
  },
];
