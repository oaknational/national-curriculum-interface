import type { Meta, StoryObj } from "@storybook/nextjs";

import AlphaCallout from ".";

const meta = {
  title: "components/atoms/AlphaCallout",
  component: AlphaCallout,
  tags: ["autodocs"],
  parameters: {},
  args: {},
} satisfies Meta<typeof AlphaCallout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
