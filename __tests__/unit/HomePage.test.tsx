/**
 * Unit Tests — Landing Page (app/page.tsx)
 *
 * Verifies:
 *  - BRIQ Foundation brand name is rendered
 *  - One-liner description is present
 *  - "Privacy Policy" CTA link exists and points to /privacy-policy
 *  - No login / signup / register elements exist
 */

import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import HomePage from "@/app/page";

// next/link renders a plain <a> in the jsdom test environment
jest.mock("next/link", () => {
  const MockLink = ({
    href,
    children,
    className,
  }: {
    href: string;
    children: React.ReactNode;
    className?: string;
  }) => (
    <a href={href} className={className}>
      {children}
    </a>
  );
  MockLink.displayName = "MockLink";
  return MockLink;
});

describe("HomePage — Landing Page", () => {
  beforeEach(() => {
    render(<HomePage />);
  });

  // -------------------------------------------------------------------
  // Brand presence
  // -------------------------------------------------------------------
  test("renders the BRIQ Foundation brand name as an h1 heading", () => {
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent("BRIQ Foundation");
  });

  // -------------------------------------------------------------------
  // One-liner description
  // -------------------------------------------------------------------
  test("renders a one-liner description about the company", () => {
    // The description mentions real estate and Chennai
    const description = screen.getByText(/real estate/i);
    expect(description).toBeInTheDocument();
  });

  test("one-liner mentions Chennai, Tamil Nadu, India", () => {
    const description = screen.getByText(/Chennai/i);
    expect(description).toBeInTheDocument();
  });

  // -------------------------------------------------------------------
  // Privacy Policy CTA link
  // -------------------------------------------------------------------
  test("renders a Privacy Policy link", () => {
    const link = screen.getByRole("link", { name: /privacy policy/i });
    expect(link).toBeInTheDocument();
  });

  test("Privacy Policy link points to /privacy-policy", () => {
    const link = screen.getByRole("link", { name: /privacy policy/i });
    expect(link).toHaveAttribute("href", "/privacy-policy");
  });

  test("there is exactly one link on the landing page", () => {
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(1);
  });

  // -------------------------------------------------------------------
  // No auth elements
  // -------------------------------------------------------------------
  test("does NOT render a login button or link", () => {
    expect(screen.queryByText(/login/i)).toBeNull();
    expect(screen.queryByRole("button", { name: /login/i })).toBeNull();
  });

  test("does NOT render a signup button or link", () => {
    expect(screen.queryByText(/sign\s*up/i)).toBeNull();
    expect(screen.queryByRole("button", { name: /sign\s*up/i })).toBeNull();
  });

  test("does NOT render a register button or link", () => {
    expect(screen.queryByText(/register/i)).toBeNull();
    expect(screen.queryByRole("button", { name: /register/i })).toBeNull();
  });

  // -------------------------------------------------------------------
  // No form elements
  // -------------------------------------------------------------------
  test("does NOT render any form elements", () => {
    expect(screen.queryByRole("form")).toBeNull();
  });

  test("does NOT render any input fields", () => {
    expect(screen.queryByRole("textbox")).toBeNull();
  });

  // -------------------------------------------------------------------
  // Layout basics
  // -------------------------------------------------------------------
  test("renders a <main> element", () => {
    expect(screen.getByRole("main")).toBeInTheDocument();
  });
});
