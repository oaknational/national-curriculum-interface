import type { Meta, StoryObj } from "@storybook/nextjs";

import SubjectLayout from ".";

import TestPlaceholder from "@/components/atoms/TestPlaceholder";
import { tabsByCategory } from "@/components/molecules/SubjectTabBar/SubjectTabBar.fixtures";
import { Category } from "@/config/constants";
import { store } from "@/fixtures/basic";

const meta = {
  title: "components/templates/SubjectLayout",
  component: SubjectLayout,
  tags: ["autodocs"],
  parameters: {
    nextjs: {
      navigation: {
        pathname: `/subjects/mathematics/${Category.BY_KEY_STAGE}/ks1`,
      },
    },
  },
  argTypes: {
    subSubject: {
      control: false,
      table: { type: { summary: "SubSubject" } },
    },
    children: {
      control: false,
      table: { type: { summary: "ReactNode" } },
    },
  },
  args: {
    subSubject: store.subsubject[0],
    tabsByCategory,
    children: <TestPlaceholder />,
  },
} satisfies Meta<typeof SubjectLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  globals: { viewport: { value: "desktop" } },
};

export const Mobile: Story = {
  globals: { viewport: { value: "mobile2" } },
};
