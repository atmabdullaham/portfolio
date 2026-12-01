import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Contact from "../Contact";

describe("Contact Component", () => {
  const mockContactData = {
    email: "test@example.com",
    phone: "+1 (555) 123-4567",
    whatsapp: "+15551234567",
  };

  const mockContactDataNoWhatsApp = {
    email: "test@example.com",
    phone: "+1 (555) 123-4567",
  };

  it("should render the editorial Contact heading", () => {
    render(<Contact contact={mockContactData} />);
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      /Let's build/i
    );
  });

  it("should display email with mailto link", () => {
    render(<Contact contact={mockContactData} />);

    const emailLink = screen.getByRole("link", {
      name: /send email to test@example.com/i,
    });
    expect(emailLink).toHaveAttribute("href", "mailto:test@example.com");
    expect(screen.getByText("test@example.com")).toBeInTheDocument();
  });

  it("should display phone with tel link", () => {
    render(<Contact contact={mockContactData} />);

    const phoneLink = screen.getByRole("link", {
      name: /call \(555\) 123-4567/i,
    });
    expect(phoneLink).toHaveAttribute("href", "tel:+1 (555) 123-4567");
    expect(screen.getByText("(555) 123-4567")).toBeInTheDocument();
  });

  it("should display WhatsApp when provided and hide when absent", () => {
    const { rerender } = render(<Contact contact={mockContactData} />);

    const whatsappLink = screen.getByRole("link", {
      name: /message on whatsapp 5551234567/i,
    });
    expect(whatsappLink).toHaveAttribute("href", "https://wa.me/15551234567");
    expect(whatsappLink).toHaveAttribute("target", "_blank");
    expect(whatsappLink).toHaveAttribute("rel", "noopener noreferrer");

    rerender(<Contact contact={mockContactDataNoWhatsApp} />);
    expect(screen.queryByText("WhatsApp")).not.toBeInTheDocument();
  });

  it("should have proper section id and icons", () => {
    const { container } = render(<Contact contact={mockContactData} />);
    expect(container.querySelector("section#contact")).toBeInTheDocument();
    expect(container.querySelector(".lucide-mail")).toBeInTheDocument();
    expect(container.querySelector(".lucide-phone")).toBeInTheDocument();
    expect(container.querySelector(".lucide-message-circle")).toBeInTheDocument();
  });
});
