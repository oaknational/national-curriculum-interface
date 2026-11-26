import type { Meta, StoryObj } from "@storybook/nextjs";

import ContentColumn from ".";

import { Policies } from "@/components/atoms/Policies";

const meta = {
  title: "components/atoms/ContentColumn",
  component: ContentColumn,
  tags: ["autodocs"],
  parameters: {},
  args: {
    children: (
      <Policies.Paragraph>
        Long-form text pages, such as the policy pages and the glossary, place
        their content in this column, which is capped at 800px wide.
      </Policies.Paragraph>
    ),
  },
} satisfies Meta<typeof ContentColumn>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
