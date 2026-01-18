import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import ProjectCard from '../ProjectCard';

/**
 * Unit Tests for ProjectCard Component
 * 
 * Tests specific examples and edge cases for the ProjectCard component.
 * Requirements: 8.2, 8.3
 */
describe('ProjectCard Component', () => {
  const mockProject = {
    id: 'test-project-1',
    name: 'Test Project',
    image: '/images/test-project.jpg',
    shortDescription: 'This is a test project description that should be displayed on the card.'
  };

  const renderWithRouter = (component) => {
    return render(
      <MemoryRouter>
        {component}
      </MemoryRouter>
    );
  };

  it('should render project name', () => {
    renderWithRouter(<ProjectCard project={mockProject} />);
    
    const projectName = screen.getByText('Test Project');
    expect(projectName).toBeInTheDocument();
  });

  it('should render project short description', () => {
    renderWithRouter(<ProjectCard project={mockProject} />);
    
    const description = screen.getByText(/This is a test project description/);
    expect(description).toBeInTheDocument();
  });

  it('should render project image with correct src and alt text', () => {
    renderWithRouter(<ProjectCard project={mockProject} />);
    
    const image = screen.getByAltText('Test Project preview');
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute('src', '/images/test-project.jpg');
  });

  it('should render "View More" button', () => {
    renderWithRouter(<ProjectCard project={mockProject} />);
    
    const viewMoreButton = screen.getByRole('link', { name: /view more/i });
    expect(viewMoreButton).toBeInTheDocument();
  });

  it('should link to correct project detail page', () => {
    renderWithRouter(<ProjectCard project={mockProject} />);
    
    const viewMoreLink = screen.getByRole('link', { name: /view more/i });
    expect(viewMoreLink).toHaveAttribute('href', '/project/test-project-1');
  });

  it('should use Card component structure', () => {
    const { container } = renderWithRouter(<ProjectCard project={mockProject} />);
    
    // Check that the card has the expected classes from shadcn/ui Card
    const card = container.querySelector('.rounded-xl.border.bg-card');
    expect(card).toBeInTheDocument();
  });

  it('should have hover effects classes', () => {
    const { container } = renderWithRouter(<ProjectCard project={mockProject} />);
    
    // Check for hover effect classes
    const card = container.querySelector('.group.hover\\:shadow-lg');
    expect(card).toBeInTheDocument();
  });

  it('should handle long project names', () => {
    const longNameProject = {
      ...mockProject,
      name: 'This is a Very Long Project Name That Should Still Display Properly'
    };
    
    renderWithRouter(<ProjectCard project={longNameProject} />);
    
    const projectName = screen.getByText(/This is a Very Long Project Name/);
    expect(projectName).toBeInTheDocument();
  });

  it('should handle long descriptions with line-clamp', () => {
    const longDescProject = {
      ...mockProject,
      shortDescription: 'This is a very long description that should be clamped to two lines. It contains a lot of text that would normally overflow the card but should be truncated with an ellipsis to maintain the card layout and visual consistency.'
    };
    
    const { container } = renderWithRouter(<ProjectCard project={longDescProject} />);
    
    // Check that line-clamp class is applied
    const description = container.querySelector('.line-clamp-2');
    expect(description).toBeInTheDocument();
  });

  it('should render with all required project fields', () => {
    const completeProject = {
      id: 'complete-project',
      name: 'Complete Project',
      image: '/images/complete.jpg',
      shortDescription: 'A complete project with all fields.'
    };
    
    renderWithRouter(<ProjectCard project={completeProject} />);
    
    expect(screen.getByText('Complete Project')).toBeInTheDocument();
    expect(screen.getByText('A complete project with all fields.')).toBeInTheDocument();
    expect(screen.getByAltText('Complete Project preview')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /view more/i })).toBeInTheDocument();
  });

  it('should have proper aspect ratio for image container', () => {
    const { container } = renderWithRouter(<ProjectCard project={mockProject} />);
    
    // Check for aspect-video class
    const imageContainer = container.querySelector('.aspect-video');
    expect(imageContainer).toBeInTheDocument();
  });

  it('should have image hover scale effect', () => {
    const { container } = renderWithRouter(<ProjectCard project={mockProject} />);
    
    // Check for group-hover:scale-105 class on image
    const image = container.querySelector('.group-hover\\:scale-105');
    expect(image).toBeInTheDocument();
  });
});
