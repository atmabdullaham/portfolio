import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Footer from '../Footer';

/**
 * Footer Component Tests
 * 
 * Tests the Footer component functionality including:
 * - Copyright information display
 * - Social links rendering
 * - Responsive behavior
 * - Accessibility features
 * 
 * Requirements: 11.1
 */
describe('Footer Component', () => {
  const mockSocialLinks = [
    {
      platform: 'github',
      url: 'https://github.com/alexjohnson',
      icon: 'Github'
    },
    {
      platform: 'linkedin',
      url: 'https://linkedin.com/in/alexjohnson',
      icon: 'Linkedin'
    },
    {
      platform: 'twitter',
      url: 'https://twitter.com/alexjohnson',
      icon: 'Twitter'
    }
  ];

  it('should render copyright information with current year', () => {
    render(<Footer />);
    
    const currentYear = new Date().getFullYear();
    const copyrightText = screen.getByText(new RegExp(`© ${currentYear} Alex Johnson. All rights reserved.`));
    
    expect(copyrightText).toBeInTheDocument();
  });

  it('should render social links when provided', () => {
    render(<Footer socialLinks={mockSocialLinks} />);
    
    // Check that social links are rendered
    const githubLink = screen.getByLabelText('Visit github profile');
    const linkedinLink = screen.getByLabelText('Visit linkedin profile');
    const twitterLink = screen.getByLabelText('Visit twitter profile');
    
    expect(githubLink).toBeInTheDocument();
    expect(linkedinLink).toBeInTheDocument();
    expect(twitterLink).toBeInTheDocument();
    
    // Check that links have correct href attributes
    expect(githubLink).toHaveAttribute('href', 'https://github.com/alexjohnson');
    expect(linkedinLink).toHaveAttribute('href', 'https://linkedin.com/in/alexjohnson');
    expect(twitterLink).toHaveAttribute('href', 'https://twitter.com/alexjohnson');
  });

  it('should render without social links when none provided', () => {
    render(<Footer />);
    
    // Should not render the "Follow me:" text when no social links
    expect(screen.queryByText('Follow me:')).not.toBeInTheDocument();
  });

  it('should render with empty social links array', () => {
    render(<Footer socialLinks={[]} />);
    
    // Should not render social links section when array is empty
    expect(screen.queryByText('Follow me:')).not.toBeInTheDocument();
  });

  it('should have proper accessibility attributes for social links', () => {
    render(<Footer socialLinks={mockSocialLinks} />);
    
    const socialLinks = screen.getAllByRole('link');
    const externalLinks = socialLinks.filter(link => 
      link.getAttribute('target') === '_blank'
    );
    
    // All social links should open in new tab and have proper rel attribute
    externalLinks.forEach(link => {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });
  });

  it('should render technology stack information', () => {
    render(<Footer />);
    
    const techStackText = screen.getByText('Built with React, Tailwind CSS, and shadcn/ui');
    expect(techStackText).toBeInTheDocument();
  });

  it('should handle unknown social platform gracefully', () => {
    const socialLinksWithUnknown = [
      ...mockSocialLinks,
      {
        platform: 'unknown-platform',
        url: 'https://unknown.com/profile',
        icon: 'Unknown'
      }
    ];
    
    render(<Footer socialLinks={socialLinksWithUnknown} />);
    
    // Should still render the known platforms
    expect(screen.getByLabelText('Visit github profile')).toBeInTheDocument();
    expect(screen.getByLabelText('Visit linkedin profile')).toBeInTheDocument();
    expect(screen.getByLabelText('Visit twitter profile')).toBeInTheDocument();
    
    // Unknown platform should not render (no error should occur)
    expect(screen.queryByLabelText('Visit unknown-platform profile')).not.toBeInTheDocument();
  });
});