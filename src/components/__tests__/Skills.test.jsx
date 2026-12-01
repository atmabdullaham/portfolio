import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Skills from "../Skills";

describe("Skills Component", () => {
  const mockSkills = [
    { name: "React", category: "frontend", icon: "react" },
    { name: "JavaScript", category: "frontend", icon: "javascript" },
    { name: "Node.js", category: "backend", icon: "nodejs" },
    { name: "Express", category: "backend", icon: "express" },
    { name: "Git", category: "tools", icon: "git" },
    { name: "Docker", category: "tools", icon: "docker" },
  ];

  it("should render the Bento Grid Skills heading", () => {
    render(<Skills skills={mockSkills} />);

    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      /Skills & Toolkit/i
    );
  });

  it("should render all skills inside Bento tiles", () => {
    render(<Skills skills={mockSkills} />);

    mockSkills.forEach((skill) => {
      expect(screen.getByText(skill.name)).toBeInTheDocument();
    });

    const badges = screen.getAllByTestId("skill-badge");
    expect(badges).toHaveLength(mockSkills.length);
  });

  it("should group skills by category and omit empty categories", () => {
    render(<Skills skills={mockSkills} />);

    expect(screen.getByText("Frontend Architecture")).toBeInTheDocument();
    expect(screen.getByText("Backend & Data")).toBeInTheDocument();
    expect(screen.getByText("Workflow & Tooling")).toBeInTheDocument();
    expect(screen.queryByText("Additional Craft")).not.toBeInTheDocument();
  });

  it("should not render when skills array is empty", () => {
    const { container } = render(<Skills skills={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it("should use 12-column Bento grid classes", () => {
    const { container } = render(<Skills skills={mockSkills} />);
    const bentoGrid = container.querySelector(".grid.grid-cols-1.lg\\:grid-cols-12");
    expect(bentoGrid).toBeInTheDocument();
  });
});
