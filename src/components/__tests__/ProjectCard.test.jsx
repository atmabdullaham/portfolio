import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import ProjectCard from "../ProjectCard";

describe("ProjectCard Component", () => {
  const mockProject = {
    id: "test-project-1",
    name: "Test Project",
    image: "/images/test-project.jpg",
    shortDescription:
      "This is a test project description that should be displayed on the card.",
    technologies: ["React", "Tailwind CSS"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/example/repo",
  };

  const renderWithRouter = (component) =>
    render(<MemoryRouter>{component}</MemoryRouter>);

  it("should render project name, short description, and image", () => {
    renderWithRouter(<ProjectCard project={mockProject} index={0} />);

    expect(screen.getByText("Test Project")).toBeInTheDocument();
    expect(
      screen.getByText(/This is a test project description/)
    ).toBeInTheDocument();

    const image = screen.getByAltText("Test Project preview");
    expect(image).toHaveAttribute("src", "/images/test-project.jpg");
  });

  it("should render Read Case Study link pointing to project detail page", () => {
    renderWithRouter(<ProjectCard project={mockProject} index={0} />);

    const detailLink = screen.getByRole("link", { name: /read case study/i });
    expect(detailLink).toHaveAttribute("href", "/project/test-project-1");
  });

  it("should support featured bento badge and standard case badge", () => {
    const { rerender } = renderWithRouter(
      <ProjectCard project={mockProject} index={0} featured />
    );
    expect(screen.getByText("Featured · 01")).toBeInTheDocument();

    rerender(
      <MemoryRouter>
        <ProjectCard project={mockProject} index={1} />
      </MemoryRouter>
    );
    expect(screen.getByText("Case · 02")).toBeInTheDocument();
  });

  it("should apply line-clamp and image hover scale effect", () => {
    const { container } = renderWithRouter(
      <ProjectCard project={mockProject} index={1} />
    );

    expect(container.querySelector(".line-clamp-2")).toBeInTheDocument();
    expect(container.querySelector(".group-hover\\:scale-105")).toBeInTheDocument();
  });
});
