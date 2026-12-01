import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import About from "../About";

describe("About Component", () => {
  const mockProps = {
    journey: "I started my programming journey 5 years ago.",
    workPreferences: "I thrive on building user-centric applications.",
    hobbies: "When I'm not coding, you'll find me exploring the outdoors.",
    pullQuote: "Quiet details build lasting software.",
  };

  it("should render editorial About heading and pull quote", () => {
    render(<About {...mockProps} />);

    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      /About Me/i
    );
    expect(
      screen.getByText(/Quiet details build lasting software/i)
    ).toBeInTheDocument();
  });

  it("should render all three numbered editorial chapters", () => {
    render(<About {...mockProps} />);

    expect(screen.getByRole("heading", { name: "My Journey" })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Craft & Approach" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Beyond the Screen" })
    ).toBeInTheDocument();
  });

  it("should display journey, work preferences, and hobbies content", () => {
    render(<About {...mockProps} />);

    expect(screen.getByText(mockProps.journey)).toBeInTheDocument();
    expect(screen.getByText(mockProps.workPreferences)).toBeInTheDocument();
    expect(screen.getByText(mockProps.hobbies)).toBeInTheDocument();
  });

  it("should have proper section id for navigation", () => {
    const { container } = render(<About {...mockProps} />);
    expect(container.querySelector("section#about")).toBeInTheDocument();
  });
});
