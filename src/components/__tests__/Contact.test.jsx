import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Contact from '../Contact';

describe('Contact Component', () => {
  const mockContactData = {
    email: 'test@example.com',
    phone: '+1 (555) 123-4567',
    whatsapp: '+15551234567'
  };

  const mockContactDataNoWhatsApp = {
    email: 'test@example.com',
    phone: '+1 (555) 123-4567'
  };

  it('should render the Contact section heading', () => {
    render(<Contact contact={mockContactData} />);
    
    expect(screen.getByText('Get In Touch')).toBeInTheDocument();
    expect(screen.getByText("Let's connect and discuss opportunities")).toBeInTheDocument();
  });

  it('should display email with mailto link', () => {
    render(<Contact contact={mockContactData} />);
    
    const emailLink = screen.getByRole('link', { name: /send email to test@example.com/i });
    expect(emailLink).toBeInTheDocument();
    expect(emailLink).toHaveAttribute('href', 'mailto:test@example.com');
    expect(screen.getByText('test@example.com')).toBeInTheDocument();
  });

  it('should display phone with tel link', () => {
    render(<Contact contact={mockContactData} />);
    
    const phoneLink = screen.getByRole('link', { name: /call \(555\) 123-4567/i });
    expect(phoneLink).toBeInTheDocument();
    expect(phoneLink).toHaveAttribute('href', 'tel:+1 (555) 123-4567');
    expect(screen.getByText('(555) 123-4567')).toBeInTheDocument();
  });

  it('should display WhatsApp when provided', () => {
    render(<Contact contact={mockContactData} />);
    
    const whatsappLink = screen.getByRole('link', { name: /message on whatsapp 5551234567/i });
    expect(whatsappLink).toBeInTheDocument();
    expect(whatsappLink).toHaveAttribute('href', 'https://wa.me/15551234567');
    expect(whatsappLink).toHaveAttribute('target', '_blank');
    expect(whatsappLink).toHaveAttribute('rel', 'noopener noreferrer');
    expect(screen.getByText('WhatsApp')).toBeInTheDocument();
  });

  it('should not display WhatsApp when not provided', () => {
    render(<Contact contact={mockContactDataNoWhatsApp} />);
    
    expect(screen.queryByText('WhatsApp')).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /message on whatsapp/i })).not.toBeInTheDocument();
  });

  it('should have proper accessibility attributes', () => {
    const { container } = render(<Contact contact={mockContactData} />);
    
    // Check for proper aria-labels
    expect(screen.getByRole('link', { name: /send email to/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /call/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /message on whatsapp/i })).toBeInTheDocument();
    
    // Check for proper semantic structure - section should have id
    const sectionElement = container.querySelector('section#contact');
    expect(sectionElement).toBeInTheDocument();
  });

  it('should format phone numbers correctly for display', () => {
    render(<Contact contact={mockContactData} />);
    
    // Should remove +1 country code for display
    expect(screen.getByText('(555) 123-4567')).toBeInTheDocument();
    expect(screen.getByText('5551234567')).toBeInTheDocument(); // WhatsApp number
  });

  it('should use shadcn/ui Card component structure', () => {
    const { container } = render(<Contact contact={mockContactData} />);
    
    // Check for Card component classes (these are from shadcn/ui)
    const cardElement = container.querySelector('[class*="border"]');
    expect(cardElement).toBeInTheDocument();
  });

  it('should display appropriate icons for each contact method', () => {
    const { container } = render(<Contact contact={mockContactData} />);
    
    // Icons should be present as SVG elements with aria-hidden="true"
    const icons = container.querySelectorAll('svg[aria-hidden="true"]');
    expect(icons.length).toBeGreaterThanOrEqual(3); // At least email, phone, and WhatsApp icons
    
    // Check for specific icon classes
    expect(container.querySelector('.lucide-mail')).toBeInTheDocument();
    expect(container.querySelector('.lucide-phone')).toBeInTheDocument();
    expect(container.querySelector('.lucide-message-circle')).toBeInTheDocument();
  });

  it('should have hover effects on contact items', () => {
    const { container } = render(<Contact contact={mockContactData} />);
    
    // Check for hover classes
    const contactItems = container.querySelectorAll('[class*="hover:"]');
    expect(contactItems.length).toBeGreaterThan(0);
  });
});