"use client";
import {
  OakFlex,
  OakRadioAsButton,
  OakRadioGroup,
} from "@oaknational/oak-components";
import { ChangeEvent, useMemo } from "react";

export type TabFilterProps = {
  selected?: string;
  items: { value: string; name: string }[];
  onChange: (newValue: string) => void;
};
export function TabFilter({ items, selected, onChange }: TabFilterProps) {
  const subStrand = useMemo(() => {
    const found = items.find((item) => item.value === selected);
    return found?.value ?? "$$all$$";
  }, [items, selected]);

  const onChangeLocal = (e: ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    onChange(newValue);
  };

  return (
    <OakFlex>
      <OakRadioGroup
        name="sub-strands"
        $flexDirection={"row"}
        $gap={"spacing-8"}
        aria-label="Choose a sub strand"
        $flexWrap={"wrap"}
        value={subStrand}
        onChange={onChangeLocal}
      >
        <OakRadioAsButton displayValue={"All"} value={"$$all$$"} />
        {items.map((item) => {
          return (
            <OakRadioAsButton
              key={item.value}
              displayValue={item.name}
              value={item.value}
            />
          );
        })}
      </OakRadioGroup>
    </OakFlex>
  );
}
