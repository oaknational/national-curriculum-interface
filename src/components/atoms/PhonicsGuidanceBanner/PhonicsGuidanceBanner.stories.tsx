import type { Meta, StoryObj } from "@storybook/nextjs";

import PhonicsGuidanceBanner from ".";

const meta = {
  title: "components/atoms/PhonicsGuidanceBanner",
  component: PhonicsGuidanceBanner,
  tags: ["autodocs"],
} satisfies Meta<typeof PhonicsGuidanceBanner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
