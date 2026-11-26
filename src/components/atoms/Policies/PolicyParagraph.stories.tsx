import type { Meta, StoryObj } from "@storybook/nextjs";

import { PolicyParagraph } from "./PolicyParagraph";

const meta = {
  title: "components/atoms/Policies/PolicyParagraph",
  component: PolicyParagraph,
  tags: ["autodocs"],
  parameters: {},
  args: {
    children:
      "We use cookies to store information on your computer. Some are essential, while others help us improve the service.",
    bold: false,
  },
} satisfies Meta<typeof PolicyParagraph>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
