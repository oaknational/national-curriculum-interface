import type { Meta, StoryObj } from "@storybook/nextjs";
import { OakBox } from "@oaknational/oak-components";

import ModalTagStrip from ".";

const meta = {
  title: "components/molecules/ModalTagStrip",
  component: ModalTagStrip,
  tags: ["autodocs"],
  parameters: {},
  args: {},
  decorators: [
    (Story) => (
      <OakBox $background={"bg-neutral"} $pa={"spacing-16"}>
        <Story />
      </OakBox>
    ),
  ],
} satisfies Meta<typeof ModalTagStrip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AllTags: Story = {
  args: {
    tags: ["Computing", "Year 3", "Key stage 2", "Algorithms", "Sorting"],
  },
};

export const SubjectOnly: Story = {
  args: {
    tags: ["Computing"],
  },
};

export const NoTags: Story = {
  args: {
    tags: [],
  },
};
