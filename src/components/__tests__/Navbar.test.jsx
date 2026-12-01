import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Navbar from "../Navbar";

describe("Navbar Component", () => {
  it("should render all minimalist editorial navigation links", () => {
    render(<Navbar />);

    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("About")).toBeInTheDocument();
    expect(screen.getByText("Journey")).toBeInTheDocument();
    expect(screen.getByText("Projects")).toBeInTheDocument();
    expect(screen.getByText("Skills")).toBeInTheDocument();
    expect(screen.getByText("Life")).toBeInTheDocument();
    expect(screen.getByText("Contact")).toBeInTheDocument();
  });

  it("should render the personal brand wordmark linking to hero", () => {
    render(<Navbar />);

    const logoLink = screen.getByRole("link", { name: /ATM Abdullah/i });
    expect(logoLink).toBeInTheDocument();
    expect(logoLink).toHaveAttribute("href", "#hero");
  });

  it("should render theme toggle and mobile menu button", () => {
    render(<Navbar />);

    expect(screen.getByLabelText("Open navigation menu")).toBeInTheDocument();
    expect(
      screen.getAllByLabelText(/editorial theme/i).length
    ).toBeGreaterThanOrEqual(1);
  });

  it("should toggle dark class when clicking theme switch", () => {
    document.documentElement.classList.add("dark");
    render(<Navbar />);

    const toggleButtons = screen.getAllByLabelText(/switch to light editorial theme/i);
    fireEvent.click(toggleButtons[0]);
    expect(document.documentElement.classList.contains("dark")).toBe(false);

    const darkButtons = screen.getAllByLabelText(/switch to dark editorial theme/i);
    fireEvent.click(darkButtons[0]);
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });

  it("should handle smooth scroll when clicking navigation links", () => {
    const mockScrollIntoView = vi.fn();
    Element.prototype.scrollIntoView = mockScrollIntoView;

    const mockSection = document.createElement("section");
    mockSection.id = "about";
    document.body.appendChild(mockSection);

    render(<Navbar />);

    const aboutLink = screen.getAllByText("About")[0];
    fireEvent.click(aboutLink);

    expect(mockScrollIntoView).toHaveBeenCalledWith({
      behavior: "smooth",
      block: "start",
    });

    document.body.removeChild(mockSection);
  });
});
