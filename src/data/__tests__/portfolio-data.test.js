import { describe, expect, it } from "vitest";
import { portfolioData } from "../portfolio-data";

describe("Portfolio Data Structure", () => {
  it("should have all required personal branding fields", () => {
    expect(portfolioData.name).toBeDefined();
    expect(portfolioData.designation).toBeDefined();
    expect(portfolioData.photo).toBeDefined();
    expect(portfolioData.resumeUrl).toBeDefined();

    expect(typeof portfolioData.name).toBe("string");
    expect(typeof portfolioData.designation).toBe("string");
    expect(typeof portfolioData.photo).toBe("string");
    expect(typeof portfolioData.resumeUrl).toBe("string");
  });

  it("should have social links with valid fields", () => {
    expect(portfolioData.socialLinks).toBeDefined();
    expect(Array.isArray(portfolioData.socialLinks)).toBe(true);
    expect(portfolioData.socialLinks.length).toBeGreaterThanOrEqual(3);

    const platforms = portfolioData.socialLinks.map((link) => link.platform);
    expect(platforms).toContain("github");
    expect(platforms).toContain("linkedin");
    expect(platforms).toContain("facebook");

    portfolioData.socialLinks.forEach((link) => {
      expect(link.platform).toBeDefined();
      expect(link.url).toBeDefined();
      expect(link.icon).toBeDefined();
    });
  });

  it("should have editorial about section with required content", () => {
    expect(portfolioData.about).toBeDefined();
    expect(typeof portfolioData.about.journey).toBe("string");
    expect(typeof portfolioData.about.workPreferences).toBe("string");
    expect(typeof portfolioData.about.hobbies).toBe("string");
    expect(typeof portfolioData.about.pullQuote).toBe("string");
  });

  it("should have skills array with categorized skills", () => {
    expect(portfolioData.skills).toBeDefined();
    expect(Array.isArray(portfolioData.skills)).toBe(true);
    expect(portfolioData.skills.length).toBeGreaterThan(0);

    portfolioData.skills.forEach((skill) => {
      expect(skill.name).toBeDefined();
      expect(skill.category).toBeDefined();
      expect(["frontend", "backend", "tools", "other"]).toContain(skill.category);
    });

    const categories = [...new Set(portfolioData.skills.map((s) => s.category))];
    expect(categories.length).toBeGreaterThan(1);
  });

  it("should have at least 3 projects with all required fields", () => {
    expect(portfolioData.projects).toBeDefined();
    expect(Array.isArray(portfolioData.projects)).toBe(true);
    expect(portfolioData.projects.length).toBeGreaterThanOrEqual(3);

    portfolioData.projects.forEach((project) => {
      expect(project.id).toBeDefined();
      expect(project.name).toBeDefined();
      expect(project.image).toBeDefined();
      expect(project.shortDescription).toBeDefined();
      expect(Array.isArray(project.technologies)).toBe(true);
      expect(project.description).toBeDefined();
      expect(project.liveUrl).toBeDefined();
      expect(project.githubUrl).toBeDefined();
      expect(Array.isArray(project.challenges)).toBe(true);
      expect(Array.isArray(project.futureImprovements)).toBe(true);
    });
  });

  it("should have visual storytelling lifeStories entries", () => {
    expect(Array.isArray(portfolioData.lifeStories)).toBe(true);
    expect(portfolioData.lifeStories.length).toBeGreaterThanOrEqual(3);

    portfolioData.lifeStories.forEach((story) => {
      expect(story.id).toBeDefined();
      expect(story.title).toBeDefined();
      expect(story.category).toBeDefined();
      expect(story.location).toBeDefined();
      expect(story.image).toBeDefined();
      expect(story.caption).toBeDefined();
      expect(story.story).toBeDefined();
    });
  });

  it("should have valid contact information", () => {
    expect(portfolioData.contact).toBeDefined();
    expect(typeof portfolioData.contact.email).toBe("string");
    expect(typeof portfolioData.contact.phone).toBe("string");
    expect(portfolioData.contact.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  });

  it("should have valid optional education and experience entries", () => {
    if (portfolioData.education) {
      expect(Array.isArray(portfolioData.education)).toBe(true);
      portfolioData.education.forEach((edu) => {
        expect(edu.institution).toBeDefined();
        expect(edu.degree).toBeDefined();
        expect(typeof edu.startYear).toBe("number");
        expect(typeof edu.endYear).toBe("number");
      });
    }

    if (portfolioData.experience) {
      expect(Array.isArray(portfolioData.experience)).toBe(true);
      portfolioData.experience.forEach((exp) => {
        expect(exp.company).toBeDefined();
        expect(exp.role).toBeDefined();
        expect(exp.startDate).toBeDefined();
        expect(exp.endDate).toBeDefined();
      });
    }
  });
});
