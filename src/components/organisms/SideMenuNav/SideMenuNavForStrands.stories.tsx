import type { Meta, StoryObj } from "@storybook/nextjs";

import { fixtures } from "./SideMenuNavForStrands.fixtures";
import { SideMenuNavForStrands } from "./SideMenuNavForStrands";

const meta = {
  title: "components/organisms/SideMenuNav/SideMenuNavForStrands",
  component: SideMenuNavForStrands,
  tags: ["autodocs"],
  parameters: {},
  args: {},
} satisfies Meta<typeof SideMenuNavForStrands>;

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
