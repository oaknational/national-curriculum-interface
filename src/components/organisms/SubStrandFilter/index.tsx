"use client";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo } from "react";

import { TabFilter } from "@/components/atoms/TabFilter";
import { track } from "@/analytics/track";
import { SubStrand } from "@/schemas";

export type SubStrandFilterProps = {
  subStrands: SubStrand[];
};

// Unselected fallback so the static HTML is complete — see `ByStrand`.
export function SubStrandFilter(props: SubStrandFilterProps) {
  return (
    <Suspense fallback={<SubStrandFilterTabs {...props} />}>
      <SelectedSubStrandFilter {...props} />
    </Suspense>
  );
}

function SelectedSubStrandFilter(props: SubStrandFilterProps) {
  const searchParams = useSearchParams();
  return (
    <SubStrandFilterTabs
      {...props}
      selected={searchParams?.get("subStrand") ?? ""}
    />
  );
}

function SubStrandFilterTabs({
  subStrands,
  selected = "",
}: SubStrandFilterProps & { selected?: string }) {
  const onChangeFilter = (subStrand: string) => {
    const params = new URLSearchParams(window.location.search);

    if (subStrand === "$$all$$") {
      params.delete("subStrand");
    } else {
      params.set("subStrand", subStrand);
    }

    const targetUrl = `?${params.toString()}`;
    window.history.pushState(null, "", targetUrl);
    track("sub_strand_filter_selected", {
      filter_name: "sub_strand",
      filter_value: subStrand === "$$all$$" ? "all" : subStrand,
    });
  };
  const items = useMemo(() => {
    return subStrands.map((s) => ({ value: s.slug, name: s.name }));
  }, [subStrands]);

  return (
    <TabFilter items={items} selected={selected} onChange={onChangeFilter} />
  );
}
