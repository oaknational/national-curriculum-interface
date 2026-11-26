import { describe, test, expect } from "vitest";

import PortableTextDefault from ".";

import { renderWithTheme } from "@/utils/test";

describe("PortableTextDefault", () => {
  test("with math", () => {
    const { baseElement } = renderWithTheme(
      <PortableTextDefault
        value={[
          {
            _type: "block",
            children: [
              {
                _type: "span",
                text: "hello",
              },
              {
                _type: "math",
                text: "$$x^2$$",
                label: "x squared",
                svg: '<svg aria-hidden="true">MOCK_MATH</svg>',
              },
              {
                _type: "span",
                text: "world",
              },
            ],
          },
        ]}
      />,
    );
    expect(baseElement.querySelector("svg")?.textContent).toEqual("MOCK_MATH");
    expect(baseElement).toMatchSnapshot();
  });

  test("reads maths out as text in the sentence, with the svg hidden", () => {
    const { container } = renderWithTheme(
      <PortableTextDefault
        value={[
          {
            _type: "block",
            children: [
              { _type: "span", text: "Area is " },
              {
                _type: "math",
                text: "$$x^2$$",
                label: "x squared",
                svg: '<svg aria-hidden="true"></svg>',
              },
              { _type: "span", text: " here" },
            ],
          },
        ]}
      />,
    );

    const paragraph = container.querySelector("p");
    expect(paragraph?.textContent).toEqual("Area is x squared here");

    const math = container.querySelector("span.math");
    expect(math?.getAttribute("aria-hidden")).toEqual("true");
    expect(math?.getAttribute("role")).toBeNull();
    expect(math?.parentElement).toBe(paragraph);
  });

  test("with link", () => {
    const { baseElement } = renderWithTheme(
      <PortableTextDefault
        value={[
          {
            _type: "block",
            children: [
              {
                _type: "span",
                text: "hello",
              },
              {
                _type: "span",
                text: "world",
                marks: ["123"],
              },
            ],
            markDefs: [
              { _key: "123", _type: "link", href: "https://example.com" },
            ],
          },
        ]}
      />,
    );
    expect(baseElement).toMatchSnapshot();
    expect(baseElement.querySelector("a")?.textContent).toEqual("world");
    expect(
      baseElement.querySelector("a")?.attributes.getNamedItem("href")?.value,
    ).toEqual("https://example.com");
  });

  test("with strong", () => {
    const { baseElement } = renderWithTheme(
      <PortableTextDefault
        value={[
          {
            _type: "block",
            children: [
              {
                _type: "span",
                text: "hello",
              },
              {
                _type: "span",
                text: "world",
                marks: ["strong01"],
              },
            ],
            markDefs: [{ _key: "strong01", _type: "strong" }],
          },
        ]}
      />,
    );
    expect(baseElement).toMatchSnapshot();
    expect(baseElement.querySelector("strong")?.textContent).toEqual("world");
  });

  test("with em", () => {
    const { baseElement } = renderWithTheme(
      <PortableTextDefault
        value={[
          {
            _type: "block",
            children: [
              {
                _type: "span",
                text: "hello",
              },
              {
                _type: "span",
                text: "world",
                marks: ["em01"],
              },
            ],
            markDefs: [{ _key: "em01", _type: "em" }],
          },
        ]}
      />,
    );
    expect(baseElement).toMatchSnapshot();
    expect(baseElement.querySelector("em")?.textContent).toEqual("world");
  });
});
