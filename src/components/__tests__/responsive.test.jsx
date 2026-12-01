import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { portfolioData } from "../../data/portfolio-data";
import About from "../About";
import Contact from "../Contact";
import Hero from "../Hero";
import PersonalLife from "../PersonalLife";
import Projects from "../Projects";
import Skills from "../Skills";

const TestWrapper = ({ children }) => <BrowserRouter>{children}</BrowserRouter>;

describe("Responsive Design Tests", () => {
  it("should render Hero with responsive editorial typography and 12-column grid", () => {
    const { container } = render(
      <TestWrapper>
        <Hero
          name={portfolioData.name}
          designation={portfolioData.designation}
          photo={portfolioData.photo}
          resumeUrl={portfolioData.resumeUrl}
          socialLinks={portfolioData.socialLinks}
        />
      </TestWrapper>
    );

    const nameHeading = screen.getByRole("heading", { level: 1 });
    expect(nameHeading).toHaveTextContent(portfolioData.name);
    expect(nameHeading).toHaveClass("font-serif", "text-5xl", "sm:text-6xl");
    expect(container.querySelector(".lg\\:grid-cols-12")).toBeInTheDocument();
  });

  it("should render About in responsive 12-column editorial layout", () => {
    const { container } = render(
      <About
        journey={portfolioData.about.journey}
        workPreferences={portfolioData.about.workPreferences}
        hobbies={portfolioData.about.hobbies}
      />
    );

    expect(screen.getByText(portfolioData.about.journey)).toBeInTheDocument();
    expect(container.querySelector(".lg\\:grid-cols-12")).toBeInTheDocument();
  });

  it("should render Projects and Skills in responsive Bento grids", () => {
    const projectsRender = render(
      <TestWrapper>
        <Projects projects={portfolioData.projects} />
      </TestWrapper>
    );
    expect(
      projectsRender.container.querySelector(".grid.grid-cols-1.lg\\:grid-cols-12")
    ).toBeInTheDocument();

    const skillsRender = render(<Skills skills={portfolioData.skills} />);
    expect(
      skillsRender.container.querySelector(".grid.grid-cols-1.lg\\:grid-cols-12")
    ).toBeInTheDocument();
  });

  it("should render PersonalLife and Contact with responsive layouts", () => {
    const lifeRender = render(
      <PersonalLife stories={portfolioData.lifeStories} />
    );
    expect(
      lifeRender.container.querySelector(".sm\\:grid-cols-2.lg\\:grid-cols-4")
    ).toBeInTheDocument();

    const contactRender = render(<Contact contact={portfolioData.contact} />);
    expect(
      contactRender.container.querySelector(".lg\\:grid-cols-12")
    ).toBeInTheDocument();
  });
});
