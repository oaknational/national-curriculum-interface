import { fixtureContentDescriptor } from "@/fixtures/builders/contentDescriptor";

export const vowels = [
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
        {
          language: "spanish",
          graphemes: "i, í, y",
          examples: "demo-spanish-1a, demo-spanish-1b",
        },
        { language: "german", graphemes: "not used in German" },
      ],
    },
    { subStrandSlug: "vowels" },
  ),
  fixtureContentDescriptor(
    {
      slug: "phoneme-long-i",
      name: "/i:/ \nSynthetic phonics row 2. The cells contain invented display values, not pronunciation guidance.",
      type: "phoneme",
      keystage: "ks2&ks3",
      // No French or Spanish variant: the table fills those cells in.
      languageVariants: [
        {
          language: "german",
          graphemes: "de-ü-2",
          examples: "demo-german-2a, demo-german-2b",
        },
      ],
    },
    { subStrandSlug: "vowels" },
  ),
];
