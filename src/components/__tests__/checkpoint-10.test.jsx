import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { portfolioData } from "../../data/portfolio-data";
import About from "../About";
import Contact from "../Contact";
import Education from "../Education";
import Experience from "../Experience";
import Footer from "../Footer";
import Hero from "../Hero";
import Navbar from "../Navbar";
import PersonalLife from "../PersonalLife";
import Projects from "../Projects";
import Skills from "../Skills";

describe("Checkpoint 10: All Section Components Rendering", () => {
  it("should render Navbar without errors", () => {
    render(<Navbar />);
    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("About")).toBeInTheDocument();
    expect(screen.getByText("Journey")).toBeInTheDocument();
    expect(screen.getByText("Projects")).toBeInTheDocument();
    expect(screen.getByText("Skills")).toBeInTheDocument();
    expect(screen.getByText("Life")).toBeInTheDocument();
    expect(screen.getByText("Contact")).toBeInTheDocument();
  });

  it("should render Hero with portfolio data", () => {
    render(
      <Hero
        name={portfolioData.name}
        designation={portfolioData.designation}
        tagline={portfolioData.tagline}
        photo={portfolioData.photo}
        resumeUrl={portfolioData.resumeUrl}
        socialLinks={portfolioData.socialLinks}
      />
    );

    expect(screen.getByText(portfolioData.name)).toBeInTheDocument();
    expect(screen.getByText(portfolioData.designation)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /download resume/i })).toHaveAttribute(
      "href",
      portfolioData.resumeUrl
    );
  });

  it("should render About, Experience, Education, Projects, Skills, PersonalLife, Contact, and Footer", () => {
    render(
      <MemoryRouter>
        <About
          journey={portfolioData.about.journey}
          workPreferences={portfolioData.about.workPreferences}
          hobbies={portfolioData.about.hobbies}
          pullQuote={portfolioData.about.pullQuote}
        />
        <Experience experience={portfolioData.experience} />
        <Education education={portfolioData.education} />
        <Projects projects={portfolioData.projects} />
        <Skills skills={portfolioData.skills} />
        <PersonalLife stories={portfolioData.lifeStories} />
        <Contact contact={portfolioData.contact} />
        <Footer socialLinks={portfolioData.socialLinks} />
      </MemoryRouter>
    );

    expect(screen.getByRole("heading", { name: /About Me/i })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Experience Timeline/i })
    ).toBeInTheDocument();
    expect(screen.getByText("Plateia Airosa Lda")).toBeInTheDocument();
    expect(screen.getByText("Scholar Stream")).toBeInTheDocument();
    expect(screen.getByText("Frontend Architecture")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Visual Storytelling/i })
    ).toBeInTheDocument();
    expect(screen.getByText(portfolioData.contact.email)).toBeInTheDocument();
  });
});
