import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import About from '../About';

describe('About Component', () => {
  const mockProps = {
    journey: 'I started my programming journey 5 years ago.',
    workPreferences: 'I thrive on building user-centric applications.',
    hobbies: 'When I\'m not coding, you\'ll find me exploring the outdoors.'
  };

  it('should render the About section with correct heading', () => {
    render(<About {...mockProps} />);
    
    expect(screen.getByText('About Me')).toBeInTheDocument();
    expect(screen.getByText('Get to know me better')).toBeInTheDocument();
  });

  it('should render all three subsections with headings', () => {
    render(<About {...mockProps} />);
    
    expect(screen.getByText('My Journey')).toBeInTheDocument();
    expect(screen.getByText('What I Love to Work On')).toBeInTheDocument();
    expect(screen.getByText('Beyond the Code')).toBeInTheDocument();
  });

  it('should display journey content', () => {
    render(<About {...mockProps} />);
    
    expect(screen.getByText(mockProps.journey)).toBeInTheDocument();
  });

  it('should display work preferences content', () => {
    render(<About {...mockProps} />);
    
    expect(screen.getByText(mockProps.workPreferences)).toBeInTheDocument();
  });

  it('should display hobbies content', () => {
    render(<About {...mockProps} />);
    
    expect(screen.getByText(mockProps.hobbies)).toBeInTheDocument();
  });

  it('should have proper section id for navigation', () => {
    const { container } = render(<About {...mockProps} />);
    
    const section = container.querySelector('#about');
    expect(section).toBeInTheDocument();
  });

  it('should render content in a structured layout', () => {
    const { container } = render(<About {...mockProps} />);
    
    // Check that the component renders with proper structure
    const section = container.querySelector('#about');
    expect(section).toBeInTheDocument();
    
    // Verify all three content areas are present
    expect(screen.getByText(mockProps.journey)).toBeInTheDocument();
    expect(screen.getByText(mockProps.workPreferences)).toBeInTheDocument();
    expect(screen.getByText(mockProps.hobbies)).toBeInTheDocument();
  });
});
