import type { Meta, StoryObj } from "@storybook/nextjs";

import HistoryContentDescriptorCard from ".";

import { fixtureContentDescriptor } from "@/fixtures/builders/contentDescriptor";
import { fixtureSubContentDescriptor } from "@/fixtures/builders/subContentDescriptor";

const meta = {
  title: "components/molecules/HistoryContentDescriptorCard",
  component: HistoryContentDescriptorCard,
  tags: ["autodocs"],
  args: {
    baseUrl: "#test",
    subjectSlug: "history",
    subStrandId: "ks3-british-history",
  },
  globals: {
    backgrounds: { value: "bg-neutral" },
  },
} satisfies Meta<typeof HistoryContentDescriptorCard>;

export default meta;
type Story = StoryObj<typeof meta>;

const cdSlug = "british-history.ks3";

const baseCd = fixtureContentDescriptor(
  {
    slug: cdSlug,
    name: "Synthetic history display: arrange three invented museum objects on labelled shelves.",
  },
  { subStrandSlug: "british-history" },
);

const scds = [
  fixtureSubContentDescriptor(
    {
      slug: `${cdSlug}.sub-0`,
      name: "Sample object one: a silver paper kite.",
    },
    { contentDescriptorSlug: cdSlug },
  ),
  fixtureSubContentDescriptor(
    {
      slug: `${cdSlug}.sub-1`,
      name: "Sample object two: a blue wooden star.",
    },
    { contentDescriptorSlug: cdSlug },
  ),
  fixtureSubContentDescriptor(
    {
      slug: `${cdSlug}.sub-2`,
      name: "Sample object three: a green glass cube.",
    },
    { contentDescriptorSlug: cdSlug },
  ),
];

export const WithSubContentDescriptors: Story = {
  args: {
    contentDescriptor: baseCd,
    subContentDescriptors: scds,
  },
};
