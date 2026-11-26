import type { Meta, StoryObj } from "@storybook/nextjs";

import { TopNav } from ".";

import { store } from "@/fixtures/basic";

const meta = {
  title: "components/organisms/TopNav",
  component: TopNav,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  args: {
    subjects: store.subject,
    subsubjects: store.subsubject,
  },
} satisfies Meta<typeof TopNav>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Mobile: Story = {
  globals: {
    viewport: { value: "mobile2" },
  },
};
