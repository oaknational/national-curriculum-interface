import type { Meta, StoryObj } from "@storybook/nextjs";

import DescriptorModalNotFound from ".";

const meta = {
  title: "components/molecules/DescriptorModalNotFound",
  component: DescriptorModalNotFound,
  tags: ["autodocs"],
} satisfies Meta<typeof DescriptorModalNotFound>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
