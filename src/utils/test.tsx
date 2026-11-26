import { oakDefaultTheme, OakThemeProvider } from "@oaknational/oak-components";
import { render, RenderOptions } from "@testing-library/react";
import { ReactNode } from "react";

export function renderWithTheme(ui: ReactNode, opts?: RenderOptions) {
  return render(ui, {
    wrapper: ({ children }) => (
      <OakThemeProvider theme={oakDefaultTheme}>{children}</OakThemeProvider>
    ),
    ...opts,
  });
}
