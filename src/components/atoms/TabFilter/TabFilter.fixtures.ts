import { TabFilterProps } from ".";

export const basic: Omit<TabFilterProps, "selected" | "onChange"> = {
  items: [
    { value: "test-1", name: "Test 1" },
    { value: "test-2", name: "Test 2" },
    { value: "test-3", name: "Test 3" },
    { value: "test-4", name: "Test 4" },
  ],
};
