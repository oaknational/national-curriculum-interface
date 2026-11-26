import { SubStrandFilterProps } from ".";

import { fixtureSubStrand } from "@/fixtures/builders/subStrand";

export const basic: SubStrandFilterProps = {
  subStrands: [
    fixtureSubStrand({ slug: "test-1" }, { strandSlug: "unknown" }),
    fixtureSubStrand({ slug: "test-2" }, { strandSlug: "unknown" }),
    fixtureSubStrand({ slug: "test-3" }, { strandSlug: "unknown" }),
    fixtureSubStrand({ slug: "test-4" }, { strandSlug: "unknown" }),
  ],
};
