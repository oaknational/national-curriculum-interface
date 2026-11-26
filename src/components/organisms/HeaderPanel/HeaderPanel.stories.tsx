import type { Meta, StoryObj } from "@storybook/nextjs";

import HeaderPanel from ".";

const meta = {
  title: "components/organisms/HeaderPanel",
  component: HeaderPanel,
  tags: ["autodocs"],
} satisfies Meta<typeof HeaderPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
