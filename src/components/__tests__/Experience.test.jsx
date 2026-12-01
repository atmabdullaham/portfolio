import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Experience from "../Experience";

describe("Experience Component", () => {
  const mockExperience = [
    {
      company: "TechCorp Solutions",
      role: "Senior Full Stack Developer",
      startDate: "2022-01",
      endDate: "Present",
      description:
        "Leading development of enterprise web applications using React and Node.js.",
    },
    {
      company: "StartupXYZ",
      role: "Full Stack Developer",
      startDate: "2020-06",
      endDate: "2021-12",
      description: "Built and maintained multiple client-facing applications.",
    },
    {
      company: "Freelance",
      role: "Web Developer",
      startDate: "2019-01",
      endDate: "2020-05",
      description:
        "Developed custom websites and web applications for small businesses.",
    },
  ];

  it("should render timeline heading when experience data exists", () => {
    render(<Experience experience={mockExperience} />);
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      /Experience Timeline/i
    );
  });

  it("should not render when experience is undefined, null, or empty", () => {
    expect(render(<Experience experience={undefined} />).container.firstChild).toBeNull();
    expect(render(<Experience experience={null} />).container.firstChild).toBeNull();
    expect(render(<Experience experience={[]} />).container.firstChild).toBeNull();
  });

  it("should display company, role, formatted date range, and description", () => {
    render(<Experience experience={mockExperience} />);

    expect(screen.getByText("TechCorp Solutions")).toBeInTheDocument();
    expect(screen.getByText("Senior Full Stack Developer")).toBeInTheDocument();
    expect(screen.getByText("Jan 2022 — Present")).toBeInTheDocument();
    expect(screen.getByText("Jun 2020 — Dec 2021")).toBeInTheDocument();
    expect(screen.getByText("Jan 2019 — May 2020")).toBeInTheDocument();
    expect(screen.getByText("Current")).toBeInTheDocument();
  });

  it("should sort experiences in reverse chronological order", () => {
    const unordered = [mockExperience[2], mockExperience[0], mockExperience[1]];
    const { container } = render(<Experience experience={unordered} />);
    const roles = Array.from(container.querySelectorAll("h3")).map(
      (el) => el.textContent
    );

    expect(roles).toEqual([
      "Senior Full Stack Developer",
      "Full Stack Developer",
      "Web Developer",
    ]);
  });

  it("should handle missing description gracefully", () => {
    render(
      <Experience
        experience={[
          {
            company: "Tech Company",
            role: "Developer",
            startDate: "2021-01",
            endDate: "2022-01",
          },
        ]}
      />
    );

    expect(screen.getByText("Tech Company")).toBeInTheDocument();
    expect(screen.getByText("Developer")).toBeInTheDocument();
  });

  it("should have proper section id for navigation", () => {
    const { container } = render(<Experience experience={mockExperience} />);
    expect(container.querySelector("section#experience")).toBeInTheDocument();
  });
});
