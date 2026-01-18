import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import Navbar from '../Navbar';

describe('Navbar Component', () => {
  it('should render all navigation links', () => {
    render(<Navbar />);
    
    // Check that all navigation links are present
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('About')).toBeInTheDocument();
    expect(screen.getByText('Skills')).toBeInTheDocument();
    expect(screen.getByText('Education')).toBeInTheDocument();
    expect(screen.getByText('Experience')).toBeInTheDocument();
    expect(screen.getByText('Projects')).toBeInTheDocument();
    expect(screen.getByText('Contact')).toBeInTheDocument();
  });

  it('should render the Portfolio brand/logo', () => {
    render(<Navbar />);
    
    const logo = screen.getByText('Portfolio');
    expect(logo).toBeInTheDocument();
    expect(logo.tagName).toBe('A');
    expect(logo).toHaveAttribute('href', '#hero');
  });

  it('should render mobile menu button on mobile', () => {
    render(<Navbar />);
    
    // The mobile menu button should be present (though hidden on desktop via CSS)
    const menuButton = screen.getByLabelText('Open navigation menu');
    expect(menuButton).toBeInTheDocument();
  });

  it('should handle smooth scroll when clicking navigation links', () => {
    // Mock scrollIntoView
    const mockScrollIntoView = vi.fn();
    Element.prototype.scrollIntoView = mockScrollIntoView;

    // Create a mock section element
    const mockSection = document.createElement('section');
    mockSection.id = 'about';
    document.body.appendChild(mockSection);

    render(<Navbar />);
    
    // Click on the About link
    const aboutLink = screen.getAllByText('About')[0]; // Get the first one (desktop nav)
    fireEvent.click(aboutLink);
    
    // Verify scrollIntoView was called
    expect(mockScrollIntoView).toHaveBeenCalledWith({
      behavior: 'smooth',
      block: 'start'
    });

    // Cleanup
    document.body.removeChild(mockSection);
  });

  it('should have correct href attributes for all navigation links', () => {
    render(<Navbar />);
    
    const expectedLinks = [
      { text: 'Home', href: '#hero' },
      { text: 'About', href: '#about' },
      { text: 'Skills', href: '#skills' },
      { text: 'Education', href: '#education' },
      { text: 'Experience', href: '#experience' },
      { text: 'Projects', href: '#projects' },
      { text: 'Contact', href: '#contact' },
    ];

    expectedLinks.forEach(({ text, href }) => {
      const links = screen.getAllByText(text);
      // Check at least one link has the correct href
      const hasCorrectHref = links.some(link => link.getAttribute('href') === href);
      expect(hasCorrectHref).toBe(true);
    });
  });
});
