import type { Meta, StoryObj } from "@storybook/nextjs";

import { basic } from "./SubStrandFilter.fixtures";

import { SubStrandFilter } from ".";

const meta = {
  title: "components/organisms/SubStrandFilter",
  component: SubStrandFilter,
  tags: ["autodocs"],
  args: { ...basic },
} satisfies Meta<typeof SubStrandFilter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Selected: Story = {
  parameters: {
    nextjs: {
      navigation: {
        searchParams: { subStrand: basic.subStrands[0]!.slug },
      },
    },
  },
};
