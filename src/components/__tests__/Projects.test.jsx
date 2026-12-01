import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import Projects from "../Projects";

describe("Projects Component", () => {
  const mockProjects = [
    {
      id: "project-1",
      name: "Test Project 1",
      image: "/images/project1.jpg",
      shortDescription: "First test project description",
      technologies: ["React", "Node.js"],
    },
    {
      id: "project-2",
      name: "Test Project 2",
      image: "/images/project2.jpg",
      shortDescription: "Second test project description",
      technologies: ["React", "Express"],
    },
    {
      id: "project-3",
      name: "Test Project 3",
      image: "/images/project3.jpg",
      shortDescription: "Third test project description",
      technologies: ["React", "MongoDB"],
    },
  ];

  const renderWithRouter = (component) =>
    render(<MemoryRouter>{component}</MemoryRouter>);

  it("should render the Featured Projects section heading", () => {
    renderWithRouter(<Projects projects={mockProjects} />);

    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      /Featured Projects/i
    );
  });

  it("should render all project cards with Read Case Study links", () => {
    renderWithRouter(<Projects projects={mockProjects} />);

    expect(screen.getByText("Test Project 1")).toBeInTheDocument();
    expect(screen.getByText("Test Project 2")).toBeInTheDocument();
    expect(screen.getByText("Test Project 3")).toBeInTheDocument();

    const links = screen.getAllByRole("link", { name: /read case study/i });
    expect(links).toHaveLength(3);
  });

  it("should use asymmetric 12-column Bento grid layout classes", () => {
    const { container } = renderWithRouter(<Projects projects={mockProjects} />);

    const grid = container.querySelector(".grid.grid-cols-1.lg\\:grid-cols-12");
    expect(grid).toBeInTheDocument();
    expect(container.querySelector(".lg\\:col-span-7")).toBeInTheDocument();
    expect(container.querySelector(".lg\\:col-span-5")).toBeInTheDocument();
  });

  it("should have proper section structure with id", () => {
    const { container } = renderWithRouter(<Projects projects={mockProjects} />);
    expect(container.querySelector("section#projects")).toBeInTheDocument();
  });

  it("should return null when projects array is empty", () => {
    const { container } = renderWithRouter(<Projects projects={[]} />);
    expect(container.firstChild).toBeNull();
  });
});
