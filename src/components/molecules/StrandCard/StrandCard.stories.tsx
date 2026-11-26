import type { Meta, StoryObj } from "@storybook/nextjs";

import StrandCard from ".";

import TestPlaceholder from "@/components/atoms/TestPlaceholder";
import { fixtureStrand } from "@/fixtures/builders/strand";

const meta = {
  title: "components/molecules/StrandCard",
  component: StrandCard,
  tags: ["autodocs"],
  parameters: {},
  args: {},
} satisfies Meta<typeof StrandCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    strand: fixtureStrand(
      {
        slug: "test",
      },
      {
        subSubjectSlug: "missing",
      },
    ),
    children: <TestPlaceholder />,
  },
};
