import type { Meta, StoryObj } from "@storybook/nextjs";

import { PolicyList } from "./PolicyList";

const meta = {
  title: "components/atoms/Policies/PolicyList",
  component: PolicyList,
  tags: ["autodocs"],
  parameters: {},
  args: {
    "aria-labelledby": undefined,
    items: [
      "Strictly necessary cookies keep the site working.",
      "Statistics cookies help us understand how the site is used.",
      "You can change your choices at any time.",
    ],
  },
} satisfies Meta<typeof PolicyList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
