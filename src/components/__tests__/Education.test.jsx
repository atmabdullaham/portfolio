import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Education from "../Education";

describe("Education Component", () => {
  const mockEducation = [
    {
      institution: "State University",
      degree: "Bachelor of Science in Computer Science",
      field: "Computer Science",
      startYear: 2015,
      endYear: 2019,
    },
    {
      institution: "Tech Academy",
      degree: "Full Stack Web Development Bootcamp",
      field: "Web Development",
      startYear: 2019,
      endYear: 2020,
    },
  ];

  it("should render when education data exists", () => {
    render(<Education education={mockEducation} />);
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      /Education & Training/i
    );
  });

  it("should not render when education is undefined, null, or empty", () => {
    expect(render(<Education education={undefined} />).container.firstChild).toBeNull();
    expect(render(<Education education={null} />).container.firstChild).toBeNull();
    expect(render(<Education education={[]} />).container.firstChild).toBeNull();
  });

  it("should display institution, degree, year range, and field", () => {
    render(<Education education={mockEducation} />);

    expect(screen.getByText("State University")).toBeInTheDocument();
    expect(screen.getByText("Tech Academy")).toBeInTheDocument();
    expect(
      screen.getByText("Bachelor of Science in Computer Science")
    ).toBeInTheDocument();
    expect(screen.getByText("2015 — 2019")).toBeInTheDocument();
    expect(screen.getByText("Computer Science")).toBeInTheDocument();
  });

  it("should handle missing field gracefully", () => {
    render(
      <Education
        education={[
          {
            institution: "Community College",
            degree: "Associate Degree",
            endYear: 2018,
          },
        ]}
      />
    );

    expect(screen.getByText("Community College")).toBeInTheDocument();
    expect(screen.getByText("2018")).toBeInTheDocument();
  });

  it("should render with proper section id and responsive grid", () => {
    const { container } = render(<Education education={mockEducation} />);
    expect(container.querySelector("section#education")).toBeInTheDocument();
    expect(
      container.querySelector(".grid.grid-cols-1.md\\:grid-cols-2")
    ).toBeInTheDocument();
  });
});
