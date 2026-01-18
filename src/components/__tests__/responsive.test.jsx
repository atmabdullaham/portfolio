import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { portfolioData } from '../../data/portfolio-data';
import About from '../About';
import Contact from '../Contact';
import Hero from '../Hero';
import Projects from '../Projects';
import Skills from '../Skills';

/**
 * Responsive Design Tests
 * 
 * Tests components to ensure proper responsive behavior and CSS classes.
 * Validates Requirements: 12.1, 12.2, 12.3, 12.4, 12.5
 */

const TestWrapper = ({ children }) => (
  <BrowserRouter>
    {children}
  </BrowserRouter>
);

describe('Responsive Design Tests', () => {
  describe('Hero Component Responsiveness', () => {
    const heroProps = {
      name: portfolioData.name,
      designation: portfolioData.designation,
      photo: portfolioData.photo,
      resumeUrl: portfolioData.resumeUrl,
      socialLinks: portfolioData.socialLinks
    };

    it('should render essential elements correctly', () => {
      render(
        <TestWrapper>
          <Hero {...heroProps} />
        </TestWrapper>
      );

      // Check that essential elements are present
      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(portfolioData.name);
      expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(portfolioData.designation);
      expect(screen.getByRole('link', { name: /download resume/i })).toBeInTheDocument();
      
      // Check that social links are present
      const socialLinks = screen.getAllByRole('link');
      expect(socialLinks.length).toBeGreaterThan(1); // Resume + social links
    });

    it('should have responsive classes for different screen sizes', () => {
      const { container } = render(
        <TestWrapper>
          <Hero {...heroProps} />
        </TestWrapper>
      );

      // Check for responsive classes in the main heading
      const nameHeading = screen.getByRole('heading', { level: 1 });
      expect(nameHeading).toHaveClass('text-3xl', 'sm:text-4xl', 'md:text-5xl', 'lg:text-6xl', 'xl:text-7xl');

      // Check for responsive grid classes
      const gridContainer = container.querySelector('.grid');
      expect(gridContainer).toHaveClass('grid-cols-1', 'lg:grid-cols-2');
    });
  });

  describe('About Component Responsiveness', () => {
    const aboutProps = {
      journey: portfolioData.about.journey,
      workPreferences: portfolioData.about.workPreferences,
      hobbies: portfolioData.about.hobbies
    };

    it('should render all content sections with responsive typography', () => {
      render(<About {...aboutProps} />);

      // Check that all three sections are present
      expect(screen.getByText('My Journey')).toBeInTheDocument();
      expect(screen.getByText('What I Love to Work On')).toBeInTheDocument();
      expect(screen.getByText('Beyond the Code')).toBeInTheDocument();
      
      // Check that content is present
      expect(screen.getByText(portfolioData.about.journey)).toBeInTheDocument();
      expect(screen.getByText(portfolioData.about.workPreferences)).toBeInTheDocument();
      expect(screen.getByText(portfolioData.about.hobbies)).toBeInTheDocument();

      // Check for responsive classes in section heading
      const sectionHeading = screen.getByRole('heading', { level: 2 });
      expect(sectionHeading).toHaveClass('text-2xl', 'sm:text-3xl', 'md:text-4xl', 'lg:text-5xl');
    });
  });

  describe('Skills Component Responsiveness', () => {
    it('should render skills with responsive grid layout', () => {
      const { container } = render(<Skills skills={portfolioData.skills} />);

      // Check that skills section is present
      expect(screen.getByText('Skills & Technologies')).toBeInTheDocument();
      
      // Check that skill badges are present
      const skillBadges = screen.getAllByTestId('skill-badge');
      expect(skillBadges.length).toBeGreaterThan(0);

      // Check for responsive grid classes
      const gridContainer = container.querySelector('.grid');
      expect(gridContainer).toHaveClass('grid-cols-1', 'sm:grid-cols-2', 'lg:grid-cols-4');
    });
  });

  describe('Projects Component Responsiveness', () => {
    it('should render projects grid with responsive layout', () => {
      const { container } = render(
        <TestWrapper>
          <Projects projects={portfolioData.projects} />
        </TestWrapper>
      );

      // Check that projects section is present
      expect(screen.getByText('Projects')).toBeInTheDocument();
      
      // Check that project cards are present
      portfolioData.projects.forEach(project => {
        expect(screen.getByText(project.name)).toBeInTheDocument();
      });

      // Check for responsive grid classes
      const gridContainer = container.querySelector('.grid');
      expect(gridContainer).toHaveClass('grid-cols-1', 'sm:grid-cols-2', 'lg:grid-cols-3');
    });
  });

  describe('Contact Component Responsiveness', () => {
    it('should render contact information with responsive layout', () => {
      render(<Contact contact={portfolioData.contact} />);

      // Check that contact section is present
      expect(screen.getByText('Get In Touch')).toBeInTheDocument();
      
      // Check that email and phone are present
      expect(screen.getByText('Email')).toBeInTheDocument();
      expect(screen.getByText('Phone')).toBeInTheDocument();
      
      // Check that contact links work
      expect(screen.getByRole('link', { name: new RegExp(portfolioData.contact.email, 'i') })).toBeInTheDocument();
    });
  });

  describe('Text Readability', () => {
    it('should have appropriate text sizing classes for readability', () => {
      render(
        <TestWrapper>
          <div>
            <Hero 
              name={portfolioData.name}
              designation={portfolioData.designation}
              photo={portfolioData.photo}
              resumeUrl={portfolioData.resumeUrl}
              socialLinks={portfolioData.socialLinks}
            />
            <About 
              journey={portfolioData.about.journey}
              workPreferences={portfolioData.about.workPreferences}
              hobbies={portfolioData.about.hobbies}
            />
          </div>
        </TestWrapper>
      );

      // Check that text elements have responsive classes
      const nameElement = screen.getByRole('heading', { level: 1 });
      const designationElement = screen.getByText(portfolioData.designation);
      
      expect(nameElement).toBeInTheDocument();
      expect(designationElement).toBeInTheDocument();
      
      // Verify text is not empty or hidden
      expect(nameElement.textContent).toBeTruthy();
      expect(designationElement.textContent).toBeTruthy();

      // Check for responsive text classes
      expect(nameElement).toHaveClass('text-3xl', 'sm:text-4xl', 'md:text-5xl');
      expect(designationElement).toHaveClass('text-xl', 'sm:text-2xl', 'md:text-3xl');
    });
  });

  describe('Spacing and Layout', () => {
    it('should have responsive padding and margins', () => {
      const { container } = render(
        <TestWrapper>
          <div>
            <Hero 
              name={portfolioData.name}
              designation={portfolioData.designation}
              photo={portfolioData.photo}
              resumeUrl={portfolioData.resumeUrl}
              socialLinks={portfolioData.socialLinks}
            />
            <About 
              journey={portfolioData.about.journey}
              workPreferences={portfolioData.about.workPreferences}
              hobbies={portfolioData.about.hobbies}
            />
          </div>
        </TestWrapper>
      );

      // Check for responsive padding classes in sections
      const heroSection = container.querySelector('#hero');
      const aboutSection = container.querySelector('#about');
      
      expect(heroSection).toHaveClass('py-12', 'sm:py-16', 'md:py-20');
      expect(aboutSection).toHaveClass('py-12', 'sm:py-16', 'md:py-20');
    });
  });
});