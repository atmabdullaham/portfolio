import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Skills from '../Skills';

describe('Skills Component', () => {
  const mockSkills = [
    { name: 'React', category: 'frontend', icon: 'react' },
    { name: 'JavaScript', category: 'frontend', icon: 'javascript' },
    { name: 'Node.js', category: 'backend', icon: 'nodejs' },
    { name: 'Express', category: 'backend', icon: 'express' },
    { name: 'Git', category: 'tools', icon: 'git' },
    { name: 'Docker', category: 'tools', icon: 'docker' },
  ];

  it('should render the section header', () => {
    render(<Skills skills={mockSkills} />);
    
    expect(screen.getByText('Skills & Technologies')).toBeInTheDocument();
    expect(screen.getByText('My technical toolkit')).toBeInTheDocument();
  });

  it('should render all skills as badges', () => {
    render(<Skills skills={mockSkills} />);
    
    // Check that all skill names are present
    mockSkills.forEach(skill => {
      expect(screen.getByText(skill.name)).toBeInTheDocument();
    });
    
    // Check that badges are rendered with correct test id
    const badges = screen.getAllByTestId('skill-badge');
    expect(badges).toHaveLength(mockSkills.length);
  });

  it('should group skills by category', () => {
    render(<Skills skills={mockSkills} />);
    
    // Check that category headers are rendered
    expect(screen.getByText('Frontend')).toBeInTheDocument();
    expect(screen.getByText('Backend')).toBeInTheDocument();
    expect(screen.getByText('Tools')).toBeInTheDocument();
  });

  it('should not render empty categories', () => {
    const skillsWithoutOther = [
      { name: 'React', category: 'frontend', icon: 'react' },
      { name: 'Node.js', category: 'backend', icon: 'nodejs' },
    ];
    
    render(<Skills skills={skillsWithoutOther} />);
    
    // "Other" category should not be rendered since there are no skills in it
    expect(screen.queryByText('Other')).not.toBeInTheDocument();
  });

  it('should render skills within their correct categories', () => {
    render(<Skills skills={mockSkills} />);
    
    // Get the container
    const container = screen.getByText('Frontend').closest('div').parentElement;
    
    // Check that frontend skills are in the frontend section
    expect(container).toHaveTextContent('React');
    expect(container).toHaveTextContent('JavaScript');
  });

  it('should handle empty skills array', () => {
    render(<Skills skills={[]} />);
    
    // Section header should still render
    expect(screen.getByText('Skills & Technologies')).toBeInTheDocument();
    
    // No category headers should be rendered
    expect(screen.queryByText('Frontend')).not.toBeInTheDocument();
    expect(screen.queryByText('Backend')).not.toBeInTheDocument();
    expect(screen.queryByText('Tools')).not.toBeInTheDocument();
    expect(screen.queryByText('Other')).not.toBeInTheDocument();
  });

  it('should have responsive grid classes', () => {
    const { container } = render(<Skills skills={mockSkills} />);
    
    // Find the grid container
    const gridContainer = container.querySelector('.grid');
    
    expect(gridContainer).toHaveClass('grid-cols-1'); // Mobile: 1 column
    expect(gridContainer).toHaveClass('md:grid-cols-2'); // Tablet: 2 columns
    expect(gridContainer).toHaveClass('lg:grid-cols-4'); // Desktop: 4 columns
  });

  it('should render category icons', () => {
    const { container } = render(<Skills skills={mockSkills} />);
    
    // Check that SVG icons are rendered (Lucide icons render as SVG)
    const icons = container.querySelectorAll('svg');
    
    // Should have at least one icon per visible category
    expect(icons.length).toBeGreaterThanOrEqual(3); // Frontend, Backend, Tools
  });
});
