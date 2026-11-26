import type { Meta, StoryObj } from "@storybook/nextjs";

import RsheGuidanceBanner from ".";

const meta = {
  title: "components/molecules/RsheGuidanceBanner",
  component: RsheGuidanceBanner,
  tags: ["autodocs"],
  parameters: {},
  args: {},
} satisfies Meta<typeof RsheGuidanceBanner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
