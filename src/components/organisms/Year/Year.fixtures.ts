import { YearProps } from ".";

import { fixtureStrand } from "@/fixtures/builders/strand";
import { fixtureSubStrand } from "@/fixtures/builders/subStrand";
import { fixtureContentDescriptor } from "@/fixtures/builders/contentDescriptor";
import { fixtureSubContentDescriptor } from "@/fixtures/builders/subContentDescriptor";

export const basic: YearProps = {
  baseUrl: "#test",
  subjectSlug: "computing",
  strands: [
    fixtureStrand(
      {
        slug: "strand-1",
        description: "A test description",
      },
      { subSubjectSlug: "unknown" },
    ),
  ],
  subStrands: [
    fixtureSubStrand(
      {
        slug: "substrand-1",
        statement: "Pupils should be taught to/about...",
      },
      { strandSlug: "strand-1" },
    ),
    fixtureSubStrand(
      { slug: "substrand-2", statement: "Pupils should be taught how to..." },
      { strandSlug: "strand-1" },
    ),
  ],
  contentDescriptors: [
    fixtureContentDescriptor(
      { slug: "cd-1", connector: "to" },
      { subStrandSlug: "substrand-1" },
    ),
    fixtureContentDescriptor(
      { slug: "cd-2", connector: "about" },
      { subStrandSlug: "substrand-1" },
    ),
    fixtureContentDescriptor(
      { slug: "cd-3", connector: "how to" },
      { subStrandSlug: "substrand-2" },
    ),
  ],
  subContentDescriptors: [
    fixtureSubContentDescriptor(
      { slug: "sub-cd-1" },
      { contentDescriptorSlug: "cd-1" },
    ),
    fixtureSubContentDescriptor(
      { slug: "sub-cd-2" },
      { contentDescriptorSlug: "cd-2" },
    ),
    fixtureSubContentDescriptor(
      {
        slug: "sub-cd-3",
        supporting_guidance: "Testing...",
      },
      { contentDescriptorSlug: "cd-3" },
    ),
  ],
};
