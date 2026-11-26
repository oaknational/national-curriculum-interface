import type { Meta, StoryObj } from "@storybook/nextjs";

import SubCdModal from ".";

import { fixtureContentDescriptor } from "@/fixtures/builders/contentDescriptor";
import { fixtureStrand } from "@/fixtures/builders/strand";
import { fixtureSubContentDescriptor } from "@/fixtures/builders/subContentDescriptor";
import { fixtureSubStrand } from "@/fixtures/builders/subStrand";
import { fixtureSubSubject } from "@/fixtures/builders/subsubject";

const meta = {
  title: "components/templates/SubCdModal",
  component: SubCdModal,
  tags: ["autodocs"],
  globals: {
    backgrounds: { value: "bg-neutral" },
  },
} satisfies Meta<typeof SubCdModal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    contentDescriptor: fixtureContentDescriptor(
      {
        slug: "sequencing",
        name: "Use sequence in programs",
      },
      { subStrandSlug: "algorithms" },
    ),
    subContentDescriptor: fixtureSubContentDescriptor(
      {
        slug: "ordering-instructions",
        name: "Order instructions precisely",
        supporting_guidance: "Ask pupils to debug a swapped instruction.",
      },
      { contentDescriptorSlug: "sequencing" },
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
    ksOrYearSlug: "year5",
  },
};

export const WithoutGuidance: Story = {
  args: {
    ...Default.args,
    subContentDescriptor: fixtureSubContentDescriptor(
      {
        slug: "ordering-instructions",
        name: "Order instructions precisely",
        supporting_guidance: "",
      },
      { contentDescriptorSlug: "sequencing" },
    ),
  },
};
