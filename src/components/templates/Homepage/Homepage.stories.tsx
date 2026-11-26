import type { Meta, StoryObj } from "@storybook/nextjs";

import { Homepage } from ".";

import { store } from "@/fixtures/basic";

const meta = {
  title: "components/templates/Homepage",
  component: Homepage,
  tags: ["autodocs"],
  argTypes: {},
  args: {
    subsubjects: store.subsubject,
    subjects: store.subject,
  },
} satisfies Meta<typeof Homepage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  globals: {
    viewport: { value: "desktop" },
  },
};
