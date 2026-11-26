import type { Meta, StoryObj } from "@storybook/nextjs";

import { basic } from "./Year.fixtures";

import Year from ".";

const meta = {
  title: "components/organisms/Year",
  component: Year,
  tags: ["autodocs"],
  parameters: {},
  args: {},
} satisfies Meta<typeof Year>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    ...basic,
  },
};
