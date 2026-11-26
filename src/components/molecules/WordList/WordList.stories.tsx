import type { Meta, StoryObj } from "@storybook/nextjs";

import WordList from ".";

import { fixtureSubContentDescriptor } from "@/fixtures/builders/subContentDescriptor";

// A lemma's translations are its supporting guidance, ordered French, Spanish, German.
const greetings = [
  fixtureSubContentDescriptor(
    {
      slug: "hello-hi",
      name: "Hello/Hi!",
      supporting_guidance: ["Bonjour! Salut!", "¡Hola!", "Hallo!"],
    },
    { contentDescriptorSlug: "greetings" },
  ),
  fixtureSubContentDescriptor(
    {
      slug: "good-morning",
      name: "Good morning!",
      supporting_guidance: ["Bonjour!", "¡Buenos días!", "Guten Morgen!"],
    },
    { contentDescriptorSlug: "greetings" },
  ),
  fixtureSubContentDescriptor(
    {
      slug: "good-evening",
      name: "Good evening!",
      supporting_guidance: ["Bonsoir", "¡Buenas tardes!", "Guten Tag!"],
    },
    { contentDescriptorSlug: "greetings" },
  ),
  fixtureSubContentDescriptor(
    {
      slug: "good-night",
      name: "Good night!",
      supporting_guidance: [
        "Bonne nuit",
        "¡Buenas noches!",
        "Guten Abend!/Gute Nacht!",
      ],
    },
    { contentDescriptorSlug: "greetings" },
  ),
];

// Inline gender markers are authored into the translation itself.
const nouns = [
  fixtureSubContentDescriptor(
    {
      slug: "boy",
      name: "boy",
      supporting_guidance: ["garçon (m)", "chico (m)", "Junge (m)"],
    },
    { contentDescriptorSlug: "nouns" },
  ),
  fixtureSubContentDescriptor(
    {
      slug: "child",
      name: "child",
      supporting_guidance: ["enfant (m)", "niño (m)", "Kind (n)"],
    },
    { contentDescriptorSlug: "nouns" },
  ),
];

const meta = {
  title: "components/molecules/WordList",
  component: WordList,
  tags: ["autodocs"],
  argTypes: {
    subContentDescriptors: {
      control: false,
      table: { type: { summary: "SubContentDescriptor[]" } },
    },
  },
  args: {
    subContentDescriptors: greetings,
  },
  globals: {
    backgrounds: { value: "bg-neutral" },
  },
} satisfies Meta<typeof WordList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  globals: {
    viewport: { value: "desktop" },
  },
};

/**
 * Below Oak's `large` breakpoint the four-column table would need horizontal
 * scrolling, so it splits into one table per language — French, then Spanish, then
 * German — each keeping the English statutory word.
 */
export const Mobile: Story = {
  globals: {
    viewport: { value: "mobile2" },
  },
};

/**
 * On a tablet the page sidebar squeezes the content column, so the per-language
 * tables stay in place until the desktop breakpoint.
 */
export const Tablet: Story = {
  globals: {
    viewport: { value: "tablet" },
  },
};

/**
 * The English list is the statutory base, so a word can outrun its translations. An
 * unauthored translation renders as a hyphen rather than an empty cell, whether its
 * entry in the vocabulary list is blank or the list stops short.
 */
export const WithMissingTranslations: Story = {
  args: {
    subContentDescriptors: [
      ...nouns,
      // Position identifies the language, so a gap is an empty entry, not a
      // dropped one - dropping would shunt German into the Spanish column.
      fixtureSubContentDescriptor(
        {
          slug: "neighbour",
          name: "neighbour",
          supporting_guidance: ["voisin (m)", "", "Nachbar (m)"],
        },
        { contentDescriptorSlug: "nouns" },
      ),
      fixtureSubContentDescriptor(
        {
          slug: "step-parent",
          name: "step-parent",
          supporting_guidance: ["beau-parent (m)"],
        },
        { contentDescriptorSlug: "nouns" },
      ),
    ],
  },
  globals: {
    viewport: { value: "desktop" },
  },
};

/**
 * Renders nothing when a word-list content descriptor has no words beneath it yet.
 */
export const Empty: Story = {
  args: {
    subContentDescriptors: [],
  },
};
