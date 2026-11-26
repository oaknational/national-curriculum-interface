import type { Meta, StoryObj } from "@storybook/nextjs";

import { SubjectTab } from ".";

const meta = {
  title: "components/atoms/SubjectTab",
  component: SubjectTab,
  tags: ["autodocs"],
  args: {
    label: "By key stage",
    href: "/subjects/computing/by-keystage/overview",
    selected: false,
    id: "overview",
    type: "overview",
  },
} satisfies Meta<typeof SubjectTab>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Selected: Story = {
  args: { selected: true },
};
