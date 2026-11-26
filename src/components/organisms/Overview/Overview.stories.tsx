import type { Meta, StoryObj } from "@storybook/nextjs";

import Overview from ".";

const meta = {
  title: "components/organisms/Overview",
  component: Overview,
  tags: ["autodocs"],
  parameters: {},
  args: {},
} satisfies Meta<typeof Overview>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    name: "Mathematics",
    slug: "mathematics",
    aims: ["Test aim 1", "Test aim 2"],
    rationale: "Test rationale",
    tools_and_datasets: "Test tools and data sets",
    strands: [],
  },
};
