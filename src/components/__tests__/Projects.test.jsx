import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import Projects from '../Projects';

/**
 * Unit Tests for Projects Component
 * 
 * Tests specific examples and edge cases for the Projects section.
 * Requirements: 8.1, 8.4
 */
describe('Projects Component', () => {
  const mockProjects = [
    {
      id: 'project-1',
      name: 'Test Project 1',
      image: '/images/project1.jpg',
      shortDescription: 'First test project description'
    },
    {
      id: 'project-2',
      name: 'Test Project 2',
      image: '/images/project2.jpg',
      shortDescription: 'Second test project description'
    },
    {
      id: 'project-3',
      name: 'Test Project 3',
      image: '/images/project3.jpg',
      shortDescription: 'Third test project description'
    }
  ];

  const renderWithRouter = (component) => {
    return render(
      <MemoryRouter>
        {component}
      </MemoryRouter>
    );
  };

  it('should render the Projects section heading', () => {
    renderWithRouter(<Projects projects={mockProjects} />);
    
    const heading = screen.getByRole('heading', { level: 2, name: 'Projects' });
    expect(heading).toBeInTheDocument();
  });

  it('should render the section description', () => {
    renderWithRouter(<Projects projects={mockProjects} />);
    
    const description = screen.getByText(/Here are some of my recent projects/);
    expect(description).toBeInTheDocument();
  });

  it('should render all project cards', () => {
    renderWithRouter(<Projects projects={mockProjects} />);
    
    expect(screen.getByText('Test Project 1')).toBeInTheDocument();
    expect(screen.getByText('Test Project 2')).toBeInTheDocument();
    expect(screen.getByText('Test Project 3')).toBeInTheDocument();
  });

  it('should render at least 3 projects (requirement 8.1)', () => {
    renderWithRouter(<Projects projects={mockProjects} />);
    
    const projectCards = screen.getAllByRole('link', { name: /view more/i });
    expect(projectCards.length).toBeGreaterThanOrEqual(3);
  });

  it('should use responsive grid layout classes', () => {
    const { container } = renderWithRouter(<Projects projects={mockProjects} />);
    
    // Check for responsive grid classes
    const grid = container.querySelector('.grid.grid-cols-1.md\\:grid-cols-2.lg\\:grid-cols-3');
    expect(grid).toBeInTheDocument();
  });

  it('should have proper section structure with id', () => {
    const { container } = renderWithRouter(<Projects projects={mockProjects} />);
    
    const section = container.querySelector('section#projects');
    expect(section).toBeInTheDocument();
  });

  it('should handle empty projects array', () => {
    renderWithRouter(<Projects projects={[]} />);
    
    // Should still render the heading and description
    expect(screen.getByRole('heading', { level: 2, name: 'Projects' })).toBeInTheDocument();
    expect(screen.getByText(/Here are some of my recent projects/)).toBeInTheDocument();
    
    // Should not render any project cards
    const projectCards = screen.queryAllByRole('link', { name: /view more/i });
    expect(projectCards).toHaveLength(0);
  });

  it('should handle single project', () => {
    const singleProject = [mockProjects[0]];
    
    renderWithRouter(<Projects projects={singleProject} />);
    
    expect(screen.getByText('Test Project 1')).toBeInTheDocument();
    
    const projectCards = screen.getAllByRole('link', { name: /view more/i });
    expect(projectCards).toHaveLength(1);
  });

  it('should handle many projects', () => {
    const manyProjects = [
      ...mockProjects,
      {
        id: 'project-4',
        name: 'Test Project 4',
        image: '/images/project4.jpg',
        shortDescription: 'Fourth test project description'
      },
      {
        id: 'project-5',
        name: 'Test Project 5',
        image: '/images/project5.jpg',
        shortDescription: 'Fifth test project description'
      }
    ];
    
    renderWithRouter(<Projects projects={manyProjects} />);
    
    const projectCards = screen.getAllByRole('link', { name: /view more/i });
    expect(projectCards).toHaveLength(5);
  });

  it('should have proper spacing and layout classes', () => {
    const { container } = renderWithRouter(<Projects projects={mockProjects} />);
    
    // Check for container and spacing classes
    const container_div = container.querySelector('.container.mx-auto.px-4');
    expect(container_div).toBeInTheDocument();
    
    // Check for grid gap classes
    const grid = container.querySelector('.gap-6.md\\:gap-8');
    expect(grid).toBeInTheDocument();
  });
});