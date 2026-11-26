import type { Meta, StoryObj } from "@storybook/nextjs";

import {
  contentDescriptors,
  subContentDescriptors,
  subStrandDeliveredAcrossTheSciences,
  subStrandDeliveredWithinBiology,
  subStrandWithDescrption,
} from "./fixtures";

import { SubStrandCard } from ".";

const meta = {
  title: "components/molecules/SubStrandCard",
  component: SubStrandCard,
  tags: ["autodocs"],
  parameters: {},
  args: {},
} satisfies Meta<typeof SubStrandCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    baseUrl: "#test",
    subjectSlug: "computing",
    sectionId: "section-id",
    subStrand: subStrandWithDescrption,
    contentDescriptors: contentDescriptors,
    subContentDescriptors: subContentDescriptors,
  },
};

export const DeliveredAcrossTheSciences: Story = {
  args: {
    ...Default.args,
    subjectSlug: "biology",
    subStrand: subStrandDeliveredAcrossTheSciences,
  },
};

export const DeliveredWithinOneScience: Story = {
  args: {
    ...Default.args,
    subjectSlug: "biology",
    subStrand: subStrandDeliveredWithinBiology,
  },
};
