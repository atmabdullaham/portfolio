import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Education from '../Education';

describe('Education Component', () => {
  const mockEducation = [
    {
      institution: "State University",
      degree: "Bachelor of Science in Computer Science",
      field: "Computer Science",
      startYear: 2015,
      endYear: 2019
    },
    {
      institution: "Tech Academy",
      degree: "Full Stack Web Development Bootcamp",
      field: "Web Development",
      startYear: 2019,
      endYear: 2020
    }
  ];

  describe('Conditional Rendering', () => {
    it('should render when education data exists', () => {
      render(<Education education={mockEducation} />);
      
      expect(screen.getByText('Education')).toBeInTheDocument();
      expect(screen.getByText('My academic background')).toBeInTheDocument();
    });

    it('should not render when education is undefined', () => {
      const { container } = render(<Education education={undefined} />);
      
      expect(container.firstChild).toBeNull();
    });

    it('should not render when education is null', () => {
      const { container } = render(<Education education={null} />);
      
      expect(container.firstChild).toBeNull();
    });

    it('should not render when education is an empty array', () => {
      const { container } = render(<Education education={[]} />);
      
      expect(container.firstChild).toBeNull();
    });
  });

  describe('Education Fields Display', () => {
    it('should display institution name for each entry', () => {
      render(<Education education={mockEducation} />);
      
      expect(screen.getByText('State University')).toBeInTheDocument();
      expect(screen.getByText('Tech Academy')).toBeInTheDocument();
    });

    it('should display degree for each entry', () => {
      render(<Education education={mockEducation} />);
      
      expect(screen.getByText('Bachelor of Science in Computer Science')).toBeInTheDocument();
      expect(screen.getByText('Full Stack Web Development Bootcamp')).toBeInTheDocument();
    });

    it('should display completion year for each entry', () => {
      render(<Education education={mockEducation} />);
      
      expect(screen.getByText('2019')).toBeInTheDocument();
      expect(screen.getByText('2020')).toBeInTheDocument();
    });

    it('should display field when provided', () => {
      render(<Education education={mockEducation} />);
      
      expect(screen.getByText('Computer Science')).toBeInTheDocument();
      expect(screen.getByText('Web Development')).toBeInTheDocument();
    });

    it('should handle missing field gracefully', () => {
      const educationWithoutField = [
        {
          institution: "Online University",
          degree: "Certificate in Data Science",
          startYear: 2021,
          endYear: 2022
        }
      ];

      render(<Education education={educationWithoutField} />);
      
      expect(screen.getByText('Online University')).toBeInTheDocument();
      expect(screen.getByText('Certificate in Data Science')).toBeInTheDocument();
      expect(screen.getByText('2022')).toBeInTheDocument();
    });
  });

  describe('Component Structure', () => {
    it('should render all education entries', () => {
      render(<Education education={mockEducation} />);
      
      // Should have 2 education entries (check by institution names)
      expect(screen.getByText('State University')).toBeInTheDocument();
      expect(screen.getByText('Tech Academy')).toBeInTheDocument();
    });

    it('should render with proper section id for navigation', () => {
      const { container } = render(<Education education={mockEducation} />);
      
      const section = container.querySelector('#education');
      expect(section).toBeInTheDocument();
    });

    it('should render graduation cap icons', () => {
      const { container } = render(<Education education={mockEducation} />);
      
      // Check for SVG icons (lucide-react renders SVGs)
      const icons = container.querySelectorAll('svg');
      expect(icons.length).toBeGreaterThan(0);
    });
  });

  describe('Responsive Design', () => {
    it('should apply responsive grid classes', () => {
      const { container } = render(<Education education={mockEducation} />);
      
      const grid = container.querySelector('.grid');
      expect(grid).toHaveClass('grid-cols-1', 'md:grid-cols-2');
    });

    it('should apply responsive text sizing', () => {
      const { container } = render(<Education education={mockEducation} />);
      
      const heading = screen.getByText('Education');
      expect(heading).toHaveClass('text-3xl', 'md:text-4xl', 'lg:text-5xl');
    });
  });
});
