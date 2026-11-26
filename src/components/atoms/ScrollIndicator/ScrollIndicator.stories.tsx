import type { Meta, StoryObj } from "@storybook/nextjs";

import ScrollIndicator from ".";

const meta = {
  title: "components/atoms/ScrollIndicator",
  component: ScrollIndicator,
  tags: ["autodocs"],
  argTypes: {
    progress: { control: { type: "range", min: 0, max: 1, step: 0.05 } },
  },
  args: { progress: 0 },
} satisfies Meta<typeof ScrollIndicator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AtStart: Story = {};

export const Halfway: Story = { args: { progress: 0.5 } };

export const AtEnd: Story = { args: { progress: 1 } };
