import type { Meta, StoryObj } from "@storybook/nextjs";

import { fixtures } from "./SideMenuNav.fixtures";

import { SideMenuNav } from ".";

const meta = {
  title: "components/organisms/SideMenuNav",
  component: SideMenuNav,
  tags: ["autodocs"],
  parameters: {},
  args: {},
} satisfies Meta<typeof SideMenuNav>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    ...fixtures,
  },
  globals: {
    viewport: { value: "desktop" },
  },
};

export const Mobile: Story = {
  args: {
    ...fixtures,
  },
  globals: {
    viewport: { value: "mobile2" },
  },
};
