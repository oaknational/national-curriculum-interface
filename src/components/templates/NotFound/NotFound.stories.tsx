import type { Meta, StoryObj } from "@storybook/nextjs";

import NotFound from ".";

const meta = {
  title: "components/templates/NotFound",
  component: NotFound,
  tags: ["autodocs"],
  parameters: {},
  args: {},
} satisfies Meta<typeof NotFound>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
