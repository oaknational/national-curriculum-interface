import type { Meta, StoryObj } from "@storybook/nextjs";

import { keyStageTabs, strandTabs } from "./SubjectTabBar.fixtures";

import SubjectTabBar from ".";

const meta = {
  title: "components/molecules/SubjectTabBar",
  component: SubjectTabBar,
  tags: ["autodocs"],
  parameters: {
    nextjs: {
      navigation: { pathname: "/subjects/mathematics/by-keystage/overview" },
    },
  },
  args: {
    tabs: keyStageTabs,
    label: "Key stages and year groups",
  },
} satisfies Meta<typeof SubjectTabBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ByKeyStage: Story = {};

export const ByStrand: Story = {
  args: { tabs: strandTabs, label: "Strands" },
  parameters: {
    nextjs: {
      navigation: { pathname: "/subjects/mathematics/by-strand/number" },
    },
  },
};

export const Overflowing: Story = {
  args: {
    tabs: [
      keyStageTabs[0]!,
      ...Array.from({ length: 11 }, (_, index) => ({
        slug: `year${index + 1}`,
        label: `Year ${index + 1}`,
        href: `/subjects/mathematics/by-keystage/year${index + 1}`,
        type: "year_group" as const,
      })),
    ],
  },
};
