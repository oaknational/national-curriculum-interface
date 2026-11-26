import type { Meta, StoryObj } from "@storybook/nextjs";

import { cookingByStrand, cookingByYear } from "./SideNavLayout.fixtures";

import SideNavLayout from ".";

import TestPlaceholder from "@/components/atoms/TestPlaceholder";

const meta = {
  title: "components/templates/SideNavLayout",
  component: SideNavLayout,
  tags: ["autodocs"],
  parameters: {},
  args: {},
} satisfies Meta<typeof SideNavLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ByStrand: Story = {
  args: {
    ...cookingByStrand,
    children: <TestPlaceholder />,
  },
  globals: {
    viewport: { value: "desktop" },
  },
};

export const ByYear: Story = {
  args: {
    ...cookingByYear,
    children: <TestPlaceholder />,
  },
  globals: {
    viewport: { value: "desktop" },
  },
};

export const Mobile: Story = {
  args: {
    ...cookingByStrand,
    children: <TestPlaceholder />,
  },
  globals: {
    viewport: { value: "mobile2" },
  },
};
