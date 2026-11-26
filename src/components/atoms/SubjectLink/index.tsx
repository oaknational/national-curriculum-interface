import { OakFlex, OakLink } from "@oaknational/oak-components";

import SubdirectoryIcon from "@/assets/SubdirectoryIcon";
import type { AnalyticsEvents } from "@/analytics/events";
import { track } from "@/analytics/track";
import { buildSubjectOverviewUrl } from "@/utils/url";

type SubjectLinkProps = {
  slug: string;
  name: string;
  navigationArea: AnalyticsEvents["navigation_selected"]["navigation_area"];
  showIcon?: boolean;
};

/** A link to a subject's overview page that reports its own navigation event. */
export function SubjectLink({
  slug,
  name,
  navigationArea,
  showIcon = true,
}: SubjectLinkProps) {
  const href = buildSubjectOverviewUrl(slug);
  const link = (
    <OakLink
      variant="secondary"
      href={href}
      $font={"heading-light-7"}
      onClick={() =>
        track("navigation_selected", {
          destination_sub_subject: slug,
          link_text: name,
          link_url: href,
          navigation_area: navigationArea,
        })
      }
    >
      {name}
    </OakLink>
  );

  if (!showIcon) return link;

  return (
    <OakFlex $alignItems="center" $gap="spacing-4">
      <SubdirectoryIcon size={20} />
      {link}
    </OakFlex>
  );
}
