import type { Meta, StoryObj } from "@storybook/nextjs";

import SubjectHeader from ".";

import SubjectTabBar from "@/components/molecules/SubjectTabBar";
import { keyStageTabs } from "@/components/molecules/SubjectTabBar/SubjectTabBar.fixtures";
import { store } from "@/fixtures/basic";

const meta = {
  title: "components/organisms/SubjectHeader",
  component: SubjectHeader,
  tags: ["autodocs"],
  argTypes: {
    subSubject: {
      control: false,
      table: { type: { summary: "SubSubject" } },
    },
  },
  args: {
    subSubject: store.subsubject[0],
    titleRef: { current: null },
    tabsRef: { current: null },
    tabsTop: 0,
    tabs: (
      <SubjectTabBar tabs={keyStageTabs} label="Key stages and year groups" />
    ),
  },
} satisfies Meta<typeof SubjectHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  globals: {
    viewport: { value: "desktop" },
  },
};

export const Mobile: Story = {
  globals: {
    viewport: { value: "mobile2" },
  },
};
