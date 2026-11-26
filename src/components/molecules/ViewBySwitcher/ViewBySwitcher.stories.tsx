import type { Meta, StoryObj } from "@storybook/nextjs";

import { getViewBySwitcherProps } from "./props";

import ViewBySwitcher from ".";

import { Category } from "@/config/constants";

const meta = {
  title: "components/molecules/ViewBySwitcher",
  component: ViewBySwitcher,
  tags: ["autodocs"],
} satisfies Meta<typeof ViewBySwitcher>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ByKeyStage: Story = {
  args: getViewBySwitcherProps("computing", Category.BY_KEY_STAGE, []),
};

export const ByStrand: Story = {
  args: getViewBySwitcherProps("computing", Category.BY_STRAND, []),
};
