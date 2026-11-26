import type { Meta, StoryObj } from "@storybook/nextjs";

import { vowels } from "./fixtures";

import PhonicsTable from ".";

const meta = {
  title: "components/molecules/PhonicsTable",
  component: PhonicsTable,
  tags: ["autodocs"],
  args: {
    label: "Vowels",
    contentDescriptors: vowels,
  },
  globals: {
    backgrounds: { value: "bg-neutral" },
  },
} satisfies Meta<typeof PhonicsTable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  globals: {
    viewport: { value: "desktop" },
  },
};

/**
 * Four text columns don't fit a phone, so the table keeps its minimum width and
 * scrolls sideways inside its rounded border.
 */
export const Mobile: Story = {
  globals: {
    viewport: { value: "mobile2" },
  },
};
