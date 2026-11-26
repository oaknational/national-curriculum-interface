import type { Meta, StoryObj } from "@storybook/nextjs";

import CdModal from ".";

import { fixtureContentDescriptor } from "@/fixtures/builders/contentDescriptor";
import { fixtureStrand } from "@/fixtures/builders/strand";
import { fixtureSubStrand } from "@/fixtures/builders/subStrand";
import { fixtureSubSubject } from "@/fixtures/builders/subsubject";

const meta = {
  title: "components/templates/CdModal",
  component: CdModal,
  tags: ["autodocs"],
  globals: {
    backgrounds: { value: "bg-neutral" },
  },
} satisfies Meta<typeof CdModal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    contentDescriptor: fixtureContentDescriptor(
      {
        slug: "sequencing",
        name: "Use sequence in programs",
        supporting_guidance: "Include unplugged examples before coding.",
      },
      { subStrandSlug: "algorithms" },
    ),
    subSubject: fixtureSubSubject(
      { slug: "computing", name: "Computing" },
      { subjectSlug: "computing" },
    ),
    strand: fixtureStrand(
      { slug: "programming", name: "Programming" },
      { subSubjectSlug: "computing" },
    ),
    subStrand: fixtureSubStrand(
      { slug: "algorithms", name: "Algorithms" },
      { strandSlug: "programming" },
    ),
    ksOrYearSlug: "ks2",
  },
};

export const WithoutGuidance: Story = {
  args: {
    ...Default.args,
    contentDescriptor: fixtureContentDescriptor(
      {
        slug: "sequencing",
        name: "Use sequence in programs",
        supporting_guidance: "",
      },
      { subStrandSlug: "algorithms" },
    ),
  },
};
