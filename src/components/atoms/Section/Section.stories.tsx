import type { Meta, StoryObj } from "@storybook/nextjs";
import { OakP } from "@oaknational/oak-components";

import Section from ".";

const meta = {
  title: "components/atoms/Section",
  component: Section,
  tags: ["autodocs"],
  args: {
    title: "Section Title",
    body: "This is the body of the section. It provides more details about the section content.",
    children: <OakP>This is a child component.</OakP>,
  },
  argTypes: {
    children: {
      control: false,
    },
  },
} satisfies Meta<typeof Section>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
