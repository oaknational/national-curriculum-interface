import { ByStrandPageProps } from ".";

import { fixtureSubStrand } from "@/fixtures/builders/subStrand";
import { fixtureContentDescriptor } from "@/fixtures/builders/contentDescriptor";
import { fixtureSubContentDescriptor } from "@/fixtures/builders/subContentDescriptor";
import { fixtureStrand } from "@/fixtures/builders/strand";

export const basic: ByStrandPageProps = {
  baseUrl: "#test",
  subjectSlug: "computing",
  strand: fixtureStrand({ slug: "strand-1" }, { subSubjectSlug: "computing" }),
  subStrands: [
    fixtureSubStrand(
      { slug: "substrand-1", statement: "Pupils should be taught about..." },
      { strandSlug: "strand-1" },
    ),
    fixtureSubStrand(
      { slug: "substrand-2", statement: "Pupils should be taught how to..." },
      { strandSlug: "strand-1" },
    ),
  ],
  contentDescriptors: [
    fixtureContentDescriptor(
      { slug: "cd-1", yeargroup: "year1", connector: "about" },
      { subStrandSlug: "substrand-1" },
    ),
    fixtureContentDescriptor(
      { slug: "cd-2", yeargroup: "year2", connector: "about" },
      { subStrandSlug: "substrand-1" },
    ),
    fixtureContentDescriptor(
      { slug: "cd-3", yeargroup: "year3", connector: "how to" },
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

export const phaseGrouped: ByStrandPageProps = {
  baseUrl: "#test",
  subjectSlug: "relationships,-sex-and-health-education",
  groupByPhase: true,
  strand: fixtureStrand(
    { slug: "relationships" },
    { subSubjectSlug: "relationships,-sex-and-health-education" },
  ),
  subStrands: [
    fixtureSubStrand(
      { slug: "families", statement: "Curriculum content:" },
      { strandSlug: "relationships" },
    ),
    fixtureSubStrand(
      { slug: "online-safety", statement: "Curriculum content:" },
      { strandSlug: "relationships" },
    ),
  ],
  contentDescriptors: [
    fixtureContentDescriptor(
      { slug: "cd-primary", keystage: "ks1&ks2" },
      { subStrandSlug: "families" },
    ),
    fixtureContentDescriptor(
      { slug: "cd-secondary", keystage: "ks3&ks4" },
      { subStrandSlug: "online-safety" },
    ),
  ],
  subContentDescriptors: [
    fixtureSubContentDescriptor(
      { slug: "sub-cd-primary" },
      { contentDescriptorSlug: "cd-primary" },
    ),
    fixtureSubContentDescriptor(
      { slug: "sub-cd-secondary" },
      { contentDescriptorSlug: "cd-secondary" },
    ),
  ],
};
