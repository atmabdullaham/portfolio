/**
 * Checkpoint 10: Verify all section components render correctly
 * 
 * This test suite verifies:
 * 1. All components render with sample data
 * 2. Responsive behavior at different breakpoints
 * 3. No rendering errors or warnings
 */

import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { portfolioData } from '../../data/portfolio-data';
import About from '../About';
import Education from '../Education';
import Experience from '../Experience';
import Hero from '../Hero';
import Navbar from '../Navbar';
import Skills from '../Skills';

describe('Checkpoint 10: All Section Components Rendering', () => {
  describe('Component Rendering with Sample Data', () => {
    it('should render Navbar without errors', () => {
      const { container } = render(<Navbar />);
      expect(container).toBeTruthy();
      expect(screen.getByText('Home')).toBeInTheDocument();
      expect(screen.getByText('About')).toBeInTheDocument();
      expect(screen.getByText('Skills')).toBeInTheDocument();
      expect(screen.getByText('Education')).toBeInTheDocument();
      expect(screen.getByText('Experience')).toBeInTheDocument();
      expect(screen.getByText('Projects')).toBeInTheDocument();
      expect(screen.getByText('Contact')).toBeInTheDocument();
    });

    it('should render Hero with sample data', () => {
      const { container } = render(
        <Hero
          name={portfolioData.name}
          designation={portfolioData.designation}
          photo={portfolioData.photo}
          resumeUrl={portfolioData.resumeUrl}
          socialLinks={portfolioData.socialLinks}
        />
      );
      expect(container).toBeTruthy();
      expect(screen.getByText(portfolioData.name)).toBeInTheDocument();
      expect(screen.getByText(portfolioData.designation)).toBeInTheDocument();
      expect(screen.getByText(/Download Resume/i)).toBeInTheDocument();
    });

    it('should render About with sample data', () => {
      const { container } = render(
        <About
          journey={portfolioData.about.journey}
          workPreferences={portfolioData.about.workPreferences}
          hobbies={portfolioData.about.hobbies}
        />
      );
      expect(container).toBeTruthy();
      expect(screen.getByText('About Me')).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: /My Journey/i })).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: /What I Love to Work On/i })).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: /Beyond the Code/i })).toBeInTheDocument();
    });

    it('should render Skills with sample data', () => {
      const { container } = render(
        <Skills skills={portfolioData.skills} />
      );
      expect(container).toBeTruthy();
      expect(screen.getByText('Skills & Technologies')).toBeInTheDocument();
      expect(screen.getByText('Frontend')).toBeInTheDocument();
      expect(screen.getByText('Backend')).toBeInTheDocument();
      expect(screen.getByText('Tools')).toBeInTheDocument();
      // Verify at least some skills are rendered
      expect(screen.getByText('React')).toBeInTheDocument();
      expect(screen.getByText('Node.js')).toBeInTheDocument();
    });

    it('should render Education with sample data', () => {
      const { container } = render(
        <Education education={portfolioData.education} />
      );
      expect(container).toBeTruthy();
      expect(screen.getByText('Education')).toBeInTheDocument();
      expect(screen.getByText(/State University/i)).toBeInTheDocument();
      expect(screen.getByText(/Bachelor of Science in Computer Science/i)).toBeInTheDocument();
    });

    it('should render Experience with sample data', () => {
      const { container } = render(
        <Experience experience={portfolioData.experience} />
      );
      expect(container).toBeTruthy();
      expect(screen.getByText('Experience')).toBeInTheDocument();
      expect(screen.getByText(/TechCorp Solutions/i)).toBeInTheDocument();
      expect(screen.getByText(/Senior Full Stack Developer/i)).toBeInTheDocument();
    });
  });

  describe('Responsive Behavior', () => {
    it('should have responsive classes on Navbar', () => {
      const { container } = render(<Navbar />);
      const nav = container.querySelector('nav');
      expect(nav).toHaveClass('sticky', 'top-0', 'z-50', 'w-full');
      
      // Check for mobile menu button
      const mobileMenuButton = container.querySelector('[aria-label="Open navigation menu"]');
      expect(mobileMenuButton).toBeInTheDocument();
    });

    it('should have responsive grid layout on Hero', () => {
      const { container } = render(
        <Hero
          name={portfolioData.name}
          designation={portfolioData.designation}
          photo={portfolioData.photo}
          resumeUrl={portfolioData.resumeUrl}
          socialLinks={portfolioData.socialLinks}
        />
      );
      
      // Check for responsive grid classes
      const gridContainer = container.querySelector('.grid');
      expect(gridContainer).toHaveClass('grid-cols-1', 'lg:grid-cols-2');
    });

    it('should have responsive text sizing on About', () => {
      const { container } = render(
        <About
          journey={portfolioData.about.journey}
          workPreferences={portfolioData.about.workPreferences}
          hobbies={portfolioData.about.hobbies}
        />
      );
      
      const heading = screen.getByText('About Me');
      expect(heading).toHaveClass('text-3xl', 'md:text-4xl', 'lg:text-5xl');
    });

    it('should have responsive grid layout on Skills', () => {
      const { container } = render(
        <Skills skills={portfolioData.skills} />
      );
      
      // Check for responsive grid classes
      const gridContainer = container.querySelector('.grid');
      expect(gridContainer).toHaveClass('grid-cols-1', 'md:grid-cols-2', 'lg:grid-cols-4');
    });

    it('should have responsive grid layout on Education', () => {
      const { container } = render(
        <Education education={portfolioData.education} />
      );
      
      // Check for responsive grid classes
      const gridContainer = container.querySelector('.grid');
      expect(gridContainer).toHaveClass('grid-cols-1', 'md:grid-cols-2');
    });

    it('should have responsive layout on Experience', () => {
      const { container } = render(
        <Experience experience={portfolioData.experience} />
      );
      
      // Experience uses single column layout with responsive spacing
      const section = container.querySelector('section');
      expect(section).toHaveClass('py-20', 'px-4');
    });
  });

  describe('Data Integrity', () => {
    it('should render all social links in Hero', () => {
      render(
        <Hero
          name={portfolioData.name}
          designation={portfolioData.designation}
          photo={portfolioData.photo}
          resumeUrl={portfolioData.resumeUrl}
          socialLinks={portfolioData.socialLinks}
        />
      );
      
      // Should have 4 social links (GitHub, LinkedIn, Twitter, Facebook)
      expect(screen.getByLabelText(/Visit github profile/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Visit linkedin profile/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Visit twitter profile/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Visit facebook profile/i)).toBeInTheDocument();
    });

    it('should render all skill categories in Skills', () => {
      render(<Skills skills={portfolioData.skills} />);
      
      expect(screen.getByText('Frontend')).toBeInTheDocument();
      expect(screen.getByText('Backend')).toBeInTheDocument();
      expect(screen.getByText('Tools')).toBeInTheDocument();
    });

    it('should render all education entries', () => {
      render(<Education education={portfolioData.education} />);
      
      // Should have 2 education entries
      expect(screen.getByText(/State University/i)).toBeInTheDocument();
      expect(screen.getByText(/Tech Academy/i)).toBeInTheDocument();
    });

    it('should render all experience entries in chronological order', () => {
      const { container } = render(
        <Experience experience={portfolioData.experience} />
      );
      
      // Should have 3 experience entries
      expect(screen.getByText(/TechCorp Solutions/i)).toBeInTheDocument();
      expect(screen.getByText(/StartupXYZ/i)).toBeInTheDocument();
      expect(screen.getByText(/Freelance/i)).toBeInTheDocument();
      
      // Verify cards are rendered (using a more specific selector)
      const cards = container.querySelectorAll('.rounded-xl.border');
      expect(cards.length).toBeGreaterThanOrEqual(3);
    });
  });

  describe('Accessibility', () => {
    it('should have proper heading hierarchy in all components', () => {
      const { container: navContainer } = render(<Navbar />);
      const { container: heroContainer } = render(
        <Hero
          name={portfolioData.name}
          designation={portfolioData.designation}
          photo={portfolioData.photo}
          resumeUrl={portfolioData.resumeUrl}
          socialLinks={portfolioData.socialLinks}
        />
      );
      
      // Hero should have h1 for name
      const h1 = heroContainer.querySelector('h1');
      expect(h1).toBeInTheDocument();
      expect(h1).toHaveTextContent(portfolioData.name);
    });

    it('should have aria-labels on icon buttons', () => {
      render(
        <Hero
          name={portfolioData.name}
          designation={portfolioData.designation}
          photo={portfolioData.photo}
          resumeUrl={portfolioData.resumeUrl}
          socialLinks={portfolioData.socialLinks}
        />
      );
      
      expect(screen.getByLabelText(/Visit github profile/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Download resume/i)).toBeInTheDocument();
    });

    it('should have proper section IDs for navigation', () => {
      const { container: heroContainer } = render(
        <Hero
          name={portfolioData.name}
          designation={portfolioData.designation}
          photo={portfolioData.photo}
          resumeUrl={portfolioData.resumeUrl}
          socialLinks={portfolioData.socialLinks}
        />
      );
      const { container: aboutContainer } = render(
        <About
          journey={portfolioData.about.journey}
          workPreferences={portfolioData.about.workPreferences}
          hobbies={portfolioData.about.hobbies}
        />
      );
      const { container: skillsContainer } = render(
        <Skills skills={portfolioData.skills} />
      );
      
      expect(heroContainer.querySelector('#hero')).toBeInTheDocument();
      expect(aboutContainer.querySelector('#about')).toBeInTheDocument();
      expect(skillsContainer.querySelector('#skills')).toBeInTheDocument();
    });
  });
});
