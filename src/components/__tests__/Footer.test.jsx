import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Footer from "../Footer";

describe("Footer Component", () => {
  const mockSocialLinks = [
    { platform: "github", url: "https://github.com/test", icon: "Github" },
    { platform: "linkedin", url: "https://linkedin.com/in/test", icon: "Linkedin" },
    { platform: "twitter", url: "https://twitter.com/test", icon: "Twitter" },
  ];

  it("should render personal brand and current year copyright", () => {
    render(<Footer />);
    const currentYear = new Date().getFullYear();

    expect(screen.getByText("A.T.M. Abdullah Al Mamun")).toBeInTheDocument();
    expect(
      screen.getByText(new RegExp(`© ${currentYear}`))
    ).toBeInTheDocument();
  });

  it("should render social links with proper accessibility attributes", () => {
    render(<Footer socialLinks={mockSocialLinks} />);

    const githubLink = screen.getByLabelText("Visit github profile");
    const linkedinLink = screen.getByLabelText("Visit linkedin profile");
    const twitterLink = screen.getByLabelText("Visit twitter profile");

    expect(githubLink).toHaveAttribute("href", "https://github.com/test");
    expect(linkedinLink).toHaveAttribute("target", "_blank");
    expect(twitterLink).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("should handle empty or unknown social platforms gracefully", () => {
    render(
      <Footer
        socialLinks={[
          ...mockSocialLinks,
          { platform: "unknown-platform", url: "https://unknown.com", icon: "X" },
        ]}
      />
    );

    expect(
      screen.queryByLabelText("Visit unknown-platform profile")
    ).not.toBeInTheDocument();
  });
});
