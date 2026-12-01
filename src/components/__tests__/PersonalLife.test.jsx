import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import PersonalLife from "../PersonalLife";

describe("PersonalLife Component", () => {
  const mockStories = [
    {
      id: "story-1",
      chapter: "01",
      category: "Travel & Trails",
      title: "Chasing Ridges",
      location: "Bandarban",
      date: "Outdoor Notes",
      image: "/images/life/hiking-trails.svg",
      caption: "Quiet valleys and early ascents.",
      story: "Hiking teaches patience and pacing.",
    },
    {
      id: "story-2",
      chapter: "02",
      category: "Photography",
      title: "Framing Light",
      location: "Dhaka",
      date: "35mm Journal",
      image: "/images/life/street-photography.svg",
      caption: "Studies in natural contrast.",
      story: "Viewfinder habits sharpen visual hierarchy.",
    },
  ];

  it("should render Visual Storytelling section and initial featured chapter", () => {
    render(<PersonalLife stories={mockStories} />);

    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      /Visual Storytelling/i
    );
    expect(screen.getByText("Hiking teaches patience and pacing.")).toBeInTheDocument();
    expect(screen.getByText("Bandarban")).toBeInTheDocument();
  });

  it("should switch featured story when clicking another chapter card", () => {
    render(<PersonalLife stories={mockStories} />);

    const secondButton = screen.getByRole("button", { name: /Framing Light/i });
    fireEvent.click(secondButton);

    expect(
      screen.getByText("Viewfinder habits sharpen visual hierarchy.")
    ).toBeInTheDocument();
    expect(screen.getByText("Dhaka")).toBeInTheDocument();
  });

  it("should return null when stories array is empty", () => {
    const { container } = render(<PersonalLife stories={[]} />);
    expect(container.firstChild).toBeNull();
  });
});
