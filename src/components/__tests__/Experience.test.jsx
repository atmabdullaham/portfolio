import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Experience from '../Experience';

describe('Experience Component', () => {
  const mockExperience = [
    {
      company: "TechCorp Solutions",
      role: "Senior Full Stack Developer",
      startDate: "2022-01",
      endDate: "Present",
      description: "Leading development of enterprise web applications using React and Node.js."
    },
    {
      company: "StartupXYZ",
      role: "Full Stack Developer",
      startDate: "2020-06",
      endDate: "2021-12",
      description: "Built and maintained multiple client-facing applications."
    },
    {
      company: "Freelance",
      role: "Web Developer",
      startDate: "2019-01",
      endDate: "2020-05",
      description: "Developed custom websites and web applications for small businesses."
    }
  ];

  describe('Conditional Rendering', () => {
    it('should render when experience data exists', () => {
      render(<Experience experience={mockExperience} />);
      
      expect(screen.getByText('Experience')).toBeInTheDocument();
      expect(screen.getByText('My professional journey')).toBeInTheDocument();
    });

    it('should not render when experience is undefined', () => {
      const { container } = render(<Experience experience={undefined} />);
      
      expect(container.firstChild).toBeNull();
    });

    it('should not render when experience is null', () => {
      const { container } = render(<Experience experience={null} />);
      
      expect(container.firstChild).toBeNull();
    });

    it('should not render when experience is an empty array', () => {
      const { container } = render(<Experience experience={[]} />);
      
      expect(container.firstChild).toBeNull();
    });
  });

  describe('Experience Fields Display', () => {
    it('should display company name for each entry', () => {
      render(<Experience experience={mockExperience} />);
      
      expect(screen.getByText('TechCorp Solutions')).toBeInTheDocument();
      expect(screen.getByText('StartupXYZ')).toBeInTheDocument();
      expect(screen.getByText('Freelance')).toBeInTheDocument();
    });

    it('should display role for each entry', () => {
      render(<Experience experience={mockExperience} />);
      
      expect(screen.getByText('Senior Full Stack Developer')).toBeInTheDocument();
      expect(screen.getByText('Full Stack Developer')).toBeInTheDocument();
      expect(screen.getByText('Web Developer')).toBeInTheDocument();
    });

    it('should display duration for each entry', () => {
      render(<Experience experience={mockExperience} />);
      
      expect(screen.getByText('Jan 2022 - Present')).toBeInTheDocument();
      expect(screen.getByText('Jun 2020 - Dec 2021')).toBeInTheDocument();
      expect(screen.getByText('Jan 2019 - May 2020')).toBeInTheDocument();
    });

    it('should display description when provided', () => {
      render(<Experience experience={mockExperience} />);
      
      expect(screen.getByText(/Leading development of enterprise web applications/)).toBeInTheDocument();
      expect(screen.getByText(/Built and maintained multiple client-facing applications/)).toBeInTheDocument();
      expect(screen.getByText(/Developed custom websites and web applications/)).toBeInTheDocument();
    });

    it('should handle missing description gracefully', () => {
      const experienceWithoutDescription = [
        {
          company: "Tech Company",
          role: "Developer",
          startDate: "2021-01",
          endDate: "2022-01"
        }
      ];

      render(<Experience experience={experienceWithoutDescription} />);
      
      expect(screen.getByText('Tech Company')).toBeInTheDocument();
      expect(screen.getByText('Developer')).toBeInTheDocument();
      expect(screen.getByText('Jan 2021 - Jan 2022')).toBeInTheDocument();
    });
  });

  describe('Chronological Ordering', () => {
    it('should display experiences in reverse chronological order (most recent first)', () => {
      const { container } = render(<Experience experience={mockExperience} />);
      
      // Get all experience cards in order
      const cards = container.querySelectorAll('[class*="rounded-xl border"]');
      
      // Extract role text from each card
      const roles = Array.from(cards).map(card => {
        const roleElement = card.querySelector('[class*="font-semibold tracking-tight"]');
        return roleElement ? roleElement.textContent : '';
      });
      
      // Should be ordered: Senior Full Stack Developer (Present), Full Stack Developer (2021), Web Developer (2020)
      expect(roles[0]).toBe('Senior Full Stack Developer');
      expect(roles[1]).toBe('Full Stack Developer');
      expect(roles[2]).toBe('Web Developer');
    });

    it('should handle "Present" as the most recent date', () => {
      const unorderedExperience = [
        {
          company: "Company B",
          role: "Role B",
          startDate: "2021-01",
          endDate: "2022-12"
        },
        {
          company: "Company A",
          role: "Role A",
          startDate: "2023-01",
          endDate: "Present"
        }
      ];

      const { container } = render(<Experience experience={unorderedExperience} />);
      
      const cards = container.querySelectorAll('[class*="rounded-xl border"]');
      const roles = Array.from(cards).map(card => {
        const roleElement = card.querySelector('[class*="font-semibold tracking-tight"]');
        return roleElement ? roleElement.textContent : '';
      });
      
      // "Present" should come first
      expect(roles[0]).toBe('Role A');
      expect(roles[1]).toBe('Role B');
    });

    it('should sort experiences with same end year by month', () => {
      const sameYearExperience = [
        {
          company: "Company A",
          role: "Role A",
          startDate: "2022-01",
          endDate: "2022-06"
        },
        {
          company: "Company B",
          role: "Role B",
          startDate: "2022-07",
          endDate: "2022-12"
        }
      ];

      const { container } = render(<Experience experience={sameYearExperience} />);
      
      const cards = container.querySelectorAll('[class*="rounded-xl border"]');
      const roles = Array.from(cards).map(card => {
        const roleElement = card.querySelector('[class*="font-semibold tracking-tight"]');
        return roleElement ? roleElement.textContent : '';
      });
      
      // December should come before June
      expect(roles[0]).toBe('Role B');
      expect(roles[1]).toBe('Role A');
    });
  });

  describe('Component Structure', () => {
    it('should render all experience entries', () => {
      render(<Experience experience={mockExperience} />);
      
      // Should have 3 experience entries
      expect(screen.getByText('TechCorp Solutions')).toBeInTheDocument();
      expect(screen.getByText('StartupXYZ')).toBeInTheDocument();
      expect(screen.getByText('Freelance')).toBeInTheDocument();
    });

    it('should render with proper section id for navigation', () => {
      const { container } = render(<Experience experience={mockExperience} />);
      
      const section = container.querySelector('#experience');
      expect(section).toBeInTheDocument();
    });

    it('should render briefcase icons', () => {
      const { container } = render(<Experience experience={mockExperience} />);
      
      // Check for SVG icons (lucide-react renders SVGs)
      const icons = container.querySelectorAll('svg');
      expect(icons.length).toBeGreaterThan(0);
    });
  });

  describe('Date Formatting', () => {
    it('should format dates correctly', () => {
      const experienceWithVariousDates = [
        {
          company: "Company",
          role: "Role",
          startDate: "2022-01",
          endDate: "2023-12"
        }
      ];

      render(<Experience experience={experienceWithVariousDates} />);
      
      expect(screen.getByText('Jan 2022 - Dec 2023')).toBeInTheDocument();
    });

    it('should handle all months correctly', () => {
      const allMonthsExperience = [
        {
          company: "Company",
          role: "Role",
          startDate: "2022-03",
          endDate: "2022-09"
        }
      ];

      render(<Experience experience={allMonthsExperience} />);
      
      expect(screen.getByText('Mar 2022 - Sep 2022')).toBeInTheDocument();
    });
  });

  describe('Responsive Design', () => {
    it('should apply responsive text sizing to heading', () => {
      render(<Experience experience={mockExperience} />);
      
      const heading = screen.getByText('Experience');
      expect(heading).toHaveClass('text-3xl', 'md:text-4xl', 'lg:text-5xl');
    });

    it('should apply responsive text sizing to role titles', () => {
      render(<Experience experience={mockExperience} />);
      
      const roleTitle = screen.getByText('Senior Full Stack Developer');
      expect(roleTitle).toHaveClass('text-xl', 'md:text-2xl');
    });
  });
});
