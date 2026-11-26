import { Category } from "@/config/constants";
import type {
  SubjectTabItem,
  SubjectTabsByCategory,
} from "@/utils/subject-tabs";

export const keyStageTabs: SubjectTabItem[] = [
  {
    slug: "overview",
    label: "Overview",
    href: "/subjects/mathematics/by-keystage/overview",
    type: "overview",
  },
  {
    slug: "ks1",
    label: "Key stage 1",
    href: "/subjects/mathematics/by-keystage/ks1",
    type: "key_stage",
  },
  {
    slug: "ks2",
    label: "Key stage 2",
    href: "/subjects/mathematics/by-keystage/ks2",
    type: "key_stage",
  },
  {
    slug: "ks3",
    label: "Key stage 3",
    href: "/subjects/mathematics/by-keystage/ks3",
    type: "key_stage",
  },
];

export const strandTabs: SubjectTabItem[] = [
  {
    slug: "overview",
    label: "Overview",
    href: "/subjects/mathematics/by-strand/overview",
    type: "overview",
  },
  {
    slug: "number",
    label: "Number",
    href: "/subjects/mathematics/by-strand/number",
    type: "strand",
  },
  {
    slug: "algebra",
    label: "Algebra",
    href: "/subjects/mathematics/by-strand/algebra",
    type: "strand",
  },
];

export const tabsByCategory: SubjectTabsByCategory = {
  [Category.BY_KEY_STAGE]: {
    tabs: keyStageTabs,
    label: "Key stages and year groups",
  },
  [Category.BY_STRAND]: { tabs: strandTabs, label: "Strands" },
};
