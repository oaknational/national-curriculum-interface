import { SideMenuNavForStrandsProps } from "./SideMenuNavForStrands";

export const fixtures: SideMenuNavForStrandsProps = {
  menus: [
    {
      title: {
        id: "test1",
        text: "Test 1",
        href: "#test1",
      },
      menuItems: [
        {
          id: "test2",
          text: "Test 2",
          href: "#test2",
        },
        {
          id: "test3",
          text: "Test 3",
          href: "#test3",
        },
      ],
    },
    {
      title: {
        id: "test4",
        text: "Test 4",
        href: "#test4",
      },
      menuItems: [
        {
          id: "test5",
          text: "Test 5",
          href: "#test5",
        },
      ],
    },
  ],
  selected: "test2",
};
