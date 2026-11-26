import { fn } from "storybook/test";
import type { Meta, StoryObj } from "@storybook/nextjs";

import { basic } from "./TabFilter.fixtures";

import { TabFilter } from ".";

const meta = {
  title: "components/atoms/TabFilter",
  component: TabFilter,
  tags: ["autodocs"],
  parameters: {},
  args: {},
} satisfies Meta<typeof TabFilter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    ...basic,
    onChange: fn(),
  },
};

export const Selected: Story = {
  args: {
    ...basic,
    onChange: fn(),
    selected: "test-2",
  },
};
