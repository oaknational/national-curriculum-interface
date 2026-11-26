import type { Meta, StoryObj } from "@storybook/nextjs";

import NonStatutoryBlock from ".";

const meta = {
  title: "components/molecules/NonStatutoryBlock",
  component: NonStatutoryBlock,
  tags: ["autodocs"],
  parameters: {},
  args: {},
} satisfies Meta<typeof NonStatutoryBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Guidance: Story = {
  args: {
    title: "Non-statutory guidance",
    value:
      "Students should be able to identify and explain algorithms in everyday contexts.",
  },
};

export const Examples: Story = {
  args: {
    title: "Non-statutory examples",
    value: "Sorting a hand of cards; following a recipe; tying a shoelace.",
  },
};
