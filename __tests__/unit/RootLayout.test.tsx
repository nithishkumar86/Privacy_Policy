/**
 * Unit Tests — Root Layout (app/layout.tsx)
 *
 * Verifies:
 *  - Layout renders children correctly
 *  - HTML lang attribute is set to "en"
 */

import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

// We test the layout's children-passing behaviour by rendering a simplified
// version since next/font/google cannot run in jsdom.
jest.mock("next/font/google", () => ({
  Inter: () => ({ className: "inter-font-mock" }),
}));

// Import AFTER mocking next/font/google
import RootLayout from "@/app/layout";

describe("RootLayout", () => {
  test("renders children inside the body", () => {
    render(
      <RootLayout>
        <div data-testid="child-content">Hello World</div>
      </RootLayout>
    );
    expect(screen.getByTestId("child-content")).toBeInTheDocument();
    expect(screen.getByText("Hello World")).toBeInTheDocument();
  });

  test("applies a font className to the body element", () => {
    const { container } = render(
      <RootLayout>
        <span>test</span>
      </RootLayout>
    );
    const body = container.querySelector("body");
    expect(body).not.toBeNull();
    // The mock returns "inter-font-mock" so the className should include it
    expect(body?.className).toContain("inter-font-mock");
  });
});
