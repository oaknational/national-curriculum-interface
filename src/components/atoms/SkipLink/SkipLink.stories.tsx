import type { Meta, StoryObj } from "@storybook/nextjs";
import { within } from "storybook/test";

import SkipLink from "./SkipLink";

const meta = {
  title: "components/atoms/SkipLink",
  component: SkipLink,
  tags: ["autodocs"],
  args: {
    href: "#main-content",
    children: "Skip to content",
  },
} satisfies Meta<typeof SkipLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Focused: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    canvas.getByTestId("skip-link").focus();
  },
};
