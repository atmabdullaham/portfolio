import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Hero from '../Hero';

/**
 * Unit Tests for Hero Component
 * 
 * Tests specific examples and edge cases for the Hero section.
 * Requirements: 2.1, 2.2, 2.3, 3.1
 */
describe('Hero Component', () => {
  const mockProps = {
    name: 'John Doe',
    designation: 'Full Stack Developer',
    photo: '/images/test-photo.jpg',
    resumeUrl: '/resume.pdf',
    socialLinks: [
      {
        platform: 'github',
        url: 'https://github.com/johndoe',
        icon: 'Github'
      },
      {
        platform: 'linkedin',
        url: 'https://linkedin.com/in/johndoe',
        icon: 'Linkedin'
      },
      {
        platform: 'twitter',
        url: 'https://twitter.com/johndoe',
        icon: 'Twitter'
      },
      {
        platform: 'facebook',
        url: 'https://facebook.com/johndoe',
        icon: 'Facebook'
      }
    ]
  };

  it('should render the name prominently', () => {
    render(<Hero {...mockProps} />);
    
    const nameElement = screen.getByRole('heading', { level: 1, name: 'John Doe' });
    expect(nameElement).toBeInTheDocument();
  });

  it('should render the designation with prominent typography', () => {
    render(<Hero {...mockProps} />);
    
    const designationElement = screen.getByRole('heading', { level: 2, name: 'Full Stack Developer' });
    expect(designationElement).toBeInTheDocument();
  });

  it('should render the Avatar component with proper structure', () => {
    const { container } = render(<Hero {...mockProps} />);
    
    // Check that the Avatar component is rendered (it has the rounded-full class)
    const avatar = container.querySelector('.rounded-full');
    expect(avatar).toBeInTheDocument();
    
    // Check that the fallback with initials is present
    const fallback = screen.getByText('JD');
    expect(fallback).toBeInTheDocument();
  });

  it('should render the resume download button with correct link', () => {
    render(<Hero {...mockProps} />);
    
    const resumeButton = screen.getByRole('link', { name: /download resume/i });
    expect(resumeButton).toBeInTheDocument();
    expect(resumeButton).toHaveAttribute('href', '/resume.pdf');
    expect(resumeButton).toHaveAttribute('download');
  });

  it('should render all social media links', () => {
    render(<Hero {...mockProps} />);
    
    const githubLink = screen.getByRole('link', { name: /visit .*github profile/i });
    const linkedinLink = screen.getByRole('link', { name: /visit .*linkedin profile/i });
    const twitterLink = screen.getByRole('link', { name: /visit .*twitter profile/i });
    const facebookLink = screen.getByRole('link', { name: /visit .*facebook profile/i });
    
    expect(githubLink).toBeInTheDocument();
    expect(linkedinLink).toBeInTheDocument();
    expect(twitterLink).toBeInTheDocument();
    expect(facebookLink).toBeInTheDocument();
  });

  it('should render social links with correct URLs and target="_blank"', () => {
    render(<Hero {...mockProps} />);
    
    const githubLink = screen.getByRole('link', { name: /visit .*github profile/i });
    expect(githubLink).toHaveAttribute('href', 'https://github.com/johndoe');
    expect(githubLink).toHaveAttribute('target', '_blank');
    expect(githubLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('should render avatar fallback with initials when photo fails to load', () => {
    render(<Hero {...mockProps} />);
    
    // The Avatar component should have a fallback with initials
    const fallback = screen.getByText('JD');
    expect(fallback).toBeInTheDocument();
  });

  it('should handle single-word names for avatar fallback', () => {
    const singleNameProps = {
      ...mockProps,
      name: 'Madonna'
    };
    
    render(<Hero {...singleNameProps} />);
    
    const fallback = screen.getByText('M');
    expect(fallback).toBeInTheDocument();
  });

  it('should render with empty social links array', () => {
    const noSocialProps = {
      ...mockProps,
      socialLinks: []
    };
    
    render(<Hero {...noSocialProps} />);
    
    // Should still render name and designation
    expect(screen.getByRole('heading', { level: 1, name: 'John Doe' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Full Stack Developer' })).toBeInTheDocument();
  });

  it('should have proper accessibility attributes on social links', () => {
    render(<Hero {...mockProps} />);
    
    const socialLinksGroup = screen.getByRole('group', { name: /social media links/i });
    expect(socialLinksGroup).toBeInTheDocument();
  });

  it('should render the hero section with proper semantic HTML', () => {
    const { container } = render(<Hero {...mockProps} />);
    
    const section = container.querySelector('section#hero');
    expect(section).toBeInTheDocument();
  });
});
