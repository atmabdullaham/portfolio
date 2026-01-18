import { describe, expect, it } from 'vitest';
import { portfolioData } from '../portfolio-data';

describe('Portfolio Data Structure', () => {
  it('should have all required personal information fields', () => {
    expect(portfolioData.name).toBeDefined();
    expect(portfolioData.designation).toBeDefined();
    expect(portfolioData.photo).toBeDefined();
    expect(portfolioData.resumeUrl).toBeDefined();
    
    expect(typeof portfolioData.name).toBe('string');
    expect(typeof portfolioData.designation).toBe('string');
    expect(typeof portfolioData.photo).toBe('string');
    expect(typeof portfolioData.resumeUrl).toBe('string');
  });

  it('should have social links with all required platforms', () => {
    expect(portfolioData.socialLinks).toBeDefined();
    expect(Array.isArray(portfolioData.socialLinks)).toBe(true);
    expect(portfolioData.socialLinks.length).toBeGreaterThanOrEqual(4);
    
    const platforms = portfolioData.socialLinks.map(link => link.platform);
    expect(platforms).toContain('github');
    expect(platforms).toContain('linkedin');
    expect(platforms).toContain('twitter');
    expect(platforms).toContain('facebook');
    
    // Verify each social link has required fields
    portfolioData.socialLinks.forEach(link => {
      expect(link.platform).toBeDefined();
      expect(link.url).toBeDefined();
      expect(link.icon).toBeDefined();
    });
  });

  it('should have about section with all required content', () => {
    expect(portfolioData.about).toBeDefined();
    expect(portfolioData.about.journey).toBeDefined();
    expect(portfolioData.about.workPreferences).toBeDefined();
    expect(portfolioData.about.hobbies).toBeDefined();
    
    expect(typeof portfolioData.about.journey).toBe('string');
    expect(typeof portfolioData.about.workPreferences).toBe('string');
    expect(typeof portfolioData.about.hobbies).toBe('string');
  });

  it('should have skills array with categorized skills', () => {
    expect(portfolioData.skills).toBeDefined();
    expect(Array.isArray(portfolioData.skills)).toBe(true);
    expect(portfolioData.skills.length).toBeGreaterThan(0);
    
    // Verify each skill has required fields
    portfolioData.skills.forEach(skill => {
      expect(skill.name).toBeDefined();
      expect(skill.category).toBeDefined();
      expect(['frontend', 'backend', 'tools', 'other']).toContain(skill.category);
    });
    
    // Verify we have skills in different categories
    const categories = [...new Set(portfolioData.skills.map(s => s.category))];
    expect(categories.length).toBeGreaterThan(1);
  });

  it('should have at least 3 projects with all required fields', () => {
    expect(portfolioData.projects).toBeDefined();
    expect(Array.isArray(portfolioData.projects)).toBe(true);
    expect(portfolioData.projects.length).toBeGreaterThanOrEqual(3);
    
    // Verify each project has all required fields
    portfolioData.projects.forEach(project => {
      expect(project.id).toBeDefined();
      expect(project.name).toBeDefined();
      expect(project.image).toBeDefined();
      expect(project.shortDescription).toBeDefined();
      expect(project.technologies).toBeDefined();
      expect(Array.isArray(project.technologies)).toBe(true);
      expect(project.description).toBeDefined();
      expect(project.liveUrl).toBeDefined();
      expect(project.githubUrl).toBeDefined();
      expect(project.challenges).toBeDefined();
      expect(Array.isArray(project.challenges)).toBe(true);
      expect(project.futureImprovements).toBeDefined();
      expect(Array.isArray(project.futureImprovements)).toBe(true);
    });
  });

  it('should have contact information with required fields', () => {
    expect(portfolioData.contact).toBeDefined();
    expect(portfolioData.contact.email).toBeDefined();
    expect(portfolioData.contact.phone).toBeDefined();
    
    expect(typeof portfolioData.contact.email).toBe('string');
    expect(typeof portfolioData.contact.phone).toBe('string');
    
    // Email should be in valid format
    expect(portfolioData.contact.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  });

  it('should have optional education field if present', () => {
    if (portfolioData.education) {
      expect(Array.isArray(portfolioData.education)).toBe(true);
      
      portfolioData.education.forEach(edu => {
        expect(edu.institution).toBeDefined();
        expect(edu.degree).toBeDefined();
        expect(edu.startYear).toBeDefined();
        expect(edu.endYear).toBeDefined();
        expect(typeof edu.startYear).toBe('number');
        expect(typeof edu.endYear).toBe('number');
      });
    }
  });

  it('should have optional experience field if present', () => {
    if (portfolioData.experience) {
      expect(Array.isArray(portfolioData.experience)).toBe(true);
      
      portfolioData.experience.forEach(exp => {
        expect(exp.company).toBeDefined();
        expect(exp.role).toBeDefined();
        expect(exp.startDate).toBeDefined();
        expect(exp.endDate).toBeDefined();
      });
    }
  });

  it('should have optional whatsapp field in contact if present', () => {
    if (portfolioData.contact.whatsapp) {
      expect(typeof portfolioData.contact.whatsapp).toBe('string');
    }
  });
});
