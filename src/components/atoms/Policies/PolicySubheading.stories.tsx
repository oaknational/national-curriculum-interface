import type { Meta, StoryObj } from "@storybook/nextjs";

import { PolicySubheading } from "./PolicySubheading";

const meta = {
  title: "components/atoms/Policies/PolicySubheading",
  component: PolicySubheading,
  tags: ["autodocs"],
  parameters: {},
  args: {
    id: "what-cookies-we-use-heading",
    children: "What cookies we use",
    tag: "h2",
  },
} satisfies Meta<typeof PolicySubheading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
