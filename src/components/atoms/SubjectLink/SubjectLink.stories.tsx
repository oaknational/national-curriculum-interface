import type { Meta, StoryObj } from "@storybook/nextjs";

import { SubjectLink } from ".";

const meta = {
  title: "components/atoms/SubjectLink",
  component: SubjectLink,
  tags: ["autodocs"],
  args: {
    slug: "biology",
    name: "Biology",
    navigationArea: "browse_subjects_dropdown",
  },
} satisfies Meta<typeof SubjectLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
