import type { Meta, StoryObj } from "@storybook/nextjs";

import { basic } from "./ByStrand.fixtures";

import { ByStrand } from ".";

const meta = {
  title: "components/organisms/ByStrand",
  component: ByStrand,
  tags: ["autodocs"],
  parameters: {},
  args: {},
} satisfies Meta<typeof ByStrand>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    ...basic,
  },
};
