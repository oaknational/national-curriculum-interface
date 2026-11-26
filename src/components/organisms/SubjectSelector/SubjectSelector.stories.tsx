import type { Meta, StoryObj } from "@storybook/nextjs";

import SubjectSelector from ".";

import { store } from "@/fixtures/basic";

const meta = {
  title: "components/organisms/SubjectSelector",
  component: SubjectSelector,
  tags: ["autodocs"],
  args: {
    subjects: store.subject,
    subsubjects: store.subsubject,
  },
} satisfies Meta<typeof SubjectSelector>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
