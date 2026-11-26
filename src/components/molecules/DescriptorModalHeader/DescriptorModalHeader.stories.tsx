import type { Meta, StoryObj } from "@storybook/nextjs";
import { OakBox } from "@oaknational/oak-components";

import DescriptorModalHeader from ".";

const meta = {
  title: "components/molecules/DescriptorModalHeader",
  component: DescriptorModalHeader,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <OakBox $background={"bg-neutral"} $pa={"spacing-32"}>
        <Story />
      </OakBox>
    ),
  ],
} satisfies Meta<typeof DescriptorModalHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    contentDescriptorName:
      "Use sequence, selection, and repetition in programs",
    subSubjectName: "Computing",
    activeTabLabel: "Key stage 2",
    strandName: "Programming",
    subStrandName: "Algorithms",
  },
};

export const WithoutOptionalTags: Story = {
  args: {
    contentDescriptorName: "Understand how search results are selected",
    subSubjectName: "Computing",
  },
};
