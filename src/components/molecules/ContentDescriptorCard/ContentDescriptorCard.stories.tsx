import type { Meta, StoryObj } from "@storybook/nextjs";

import ContentDescriptorCard from ".";

import { fixtureContentDescriptor } from "@/fixtures/builders/contentDescriptor";

const meta = {
  title: "components/molecules/ContentDescriptorCard",
  component: ContentDescriptorCard,
  tags: ["autodocs"],
  parameters: {},
  args: {
    pathSegment: "content-descriptor",
  },
  globals: {
    backgrounds: { value: "bg-neutral" },
  },
} satisfies Meta<typeof ContentDescriptorCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    baseUrl: "#test",
    pathSegment: "content-descriptor",
    subStrandId: "ks3-test",
    subjectSlug: "computing",
    descriptor: fixtureContentDescriptor(
      { slug: "test" },
      { subStrandSlug: "test" },
    ),
  },
};

export const WithAdditionalGuidance: Story = {
  args: {
    baseUrl: "#test",
    pathSegment: "content-descriptor",
    subStrandId: "ks3-test",
    subjectSlug: "computing",
    descriptor: fixtureContentDescriptor(
      {
        slug: "test slug content descriptor",
        supporting_guidance: "This is some additional guidance.",
      },
      { subStrandSlug: "test" },
    ),
  },
};

export const WithHigher: Story = {
  args: {
    baseUrl: "#test",
    pathSegment: "content-descriptor",
    subStrandId: "ks3-test",
    subjectSlug: "computing",
    descriptor: fixtureContentDescriptor(
      {
        slug: "test",
        type: "higher",
      },
      { subStrandSlug: "test" },
    ),
  },
};

export const WithAll: Story = {
  args: {
    baseUrl: "#test",
    pathSegment: "content-descriptor",
    subStrandId: "ks3-test",
    subjectSlug: "computing",
    descriptor: fixtureContentDescriptor(
      {
        slug: "test slug content descriptor",
        type: "higher",
        supporting_guidance: "This is some additional guidance.",
      },
      { subStrandSlug: "test" },
    ),
  },
};
