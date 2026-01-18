# Implementation Plan: Portfolio Website

## Overview

This implementation plan breaks down the portfolio website development into incremental, testable steps. Each task builds on previous work, starting with project setup, then implementing core components, adding routing and navigation, and finally integrating everything together. Testing tasks are marked as optional to allow for faster MVP development while maintaining the option for comprehensive test coverage.

## Tasks

- [ ] 1. Project setup and configuration
  - [x] 1.1 Install and configure Tailwind CSS
    - Install tailwindcss, postcss, autoprefixer
    - Initialize Tailwind configuration
    - Update index.css with Tailwind directives
    - _Requirements: 13.2_
  
  - [x] 1.2 Install and configure shadcn/ui
    - Install shadcn/ui CLI and initialize
    - Configure components.json with blackish theme
    - Set up CSS variables for blackish color scheme
    - _Requirements: 13.1, 13.2, 13.4_
  
  - [x] 1.3 Install required dependencies
    - Install React Router DOM
    - Install Lucide React for icons
    - Install Vitest and React Testing Library
    - Install fast-check for property-based testing
    - Install jest-axe for accessibility testing
    - _Requirements: 13.1, 13.2_
  
  - [x] 1.4 Set up project structure
    - Create components directory
    - Create pages directory
    - Create data directory
    - Create lib directory
    - _Requirements: 13.1, 13.2_

- [ ] 2. Create portfolio data structure and sample data
  - [x] 2.1 Create data models file
    - Create src/data/portfolio-data.js with data structure
    - Define sample data including at least 3 projects
    - Include all required fields (name, designation, photo, resume, social links, about, skills, projects, contact)
    - _Requirements: 8.1, 2.1, 2.2, 2.3_
  
  - [x] 2.2 Add placeholder assets
    - Create public/images directory
    - Add placeholder images for professional photo and projects
    - Add sample resume.pdf to public directory
    - _Requirements: 2.1, 8.2_

- [ ] 3. Install shadcn/ui components
  - [x] 3.1 Install Button component
    - Run shadcn/ui add command for Button
    - _Requirements: 2.3, 8.3_
  
  - [x] 3.2 Install Card component
    - Run shadcn/ui add command for Card
    - _Requirements: 4.1, 6.1, 7.1, 8.2, 10.1_
  
  - [x] 3.3 Install Badge component
    - Run shadcn/ui add command for Badge
    - _Requirements: 5.1, 9.1_
  
  - [x] 3.4 Install Sheet component
    - Run shadcn/ui add command for Sheet (for mobile menu)
    - _Requirements: 1.3, 1.4_
  
  - [x] 3.5 Install Avatar component
    - Run shadcn/ui add command for Avatar
    - _Requirements: 2.2_
  
  - [x] 3.6 Install Separator component
    - Run shadcn/ui add command for Separator
    - _Requirements: 13.3_

- [ ] 4. Implement Navbar component
  - [x] 4.1 Create Navbar component with navigation links to all sections
    - Implement desktop horizontal navigation
    - Implement mobile hamburger menu using shadcn/ui Sheet component
    - Add smooth scroll functionality for anchor links
    - Style with blackish theme
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5_
  
  - [ ]\* 4.2 Write unit tests for Navbar
    - Test that all navigation links are rendered
    - Test mobile menu toggle functionality
    - Test rendering at different viewport sizes
    - _Requirements: 1.1, 1.3_
  
  - [ ]\* 4.3 Write property test for navigation link scrolling
    - **Property 1: Navigation link scrolling**
    - **Validates: Requirements 1.2**
  
  - [ ]\* 4.4 Write property test for mobile menu toggle
    - **Property 2: Mobile menu toggle**
    - **Validates: Requirements 1.4**
  
  - [ ]\* 4.5 Write property test for responsive navbar accessibility
    - **Property 3: Responsive navbar accessibility**
    - **Validates: Requirements 1.5**

- [ ] 5. Implement Hero section component
  - [x] 5.1 Create Hero component with designation, photo, and resume button
    - Display professional photo using shadcn/ui Avatar component
    - Display designation with prominent typography
    - Add resume download button with link to resume.pdf
    - Render social media links as icon buttons
    - Implement responsive layout (grid for desktop, column for mobile)
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 3.1, 3.2, 3.4_
  
  - [ ]\* 5.2 Write unit tests for Hero component
    - Test that designation, photo, and resume button are rendered
    - Test that all social links are rendered
    - _Requirements: 2.1, 2.2, 2.3, 3.1_
  
  - [ ]\* 5.3 Write property test for resume download trigger
    - **Property 4: Resume download trigger**
    - **Validates: Requirements 2.4**
  
  - [ ]\* 5.4 Write property test for external links
    - **Property 5: External links open in new tabs**
    - **Validates: Requirements 3.2, 9.7, 9.8**
  
  - [ ]\* 5.5 Write property test for social link accessibility
    - **Property 6: Social link accessibility**
    - **Validates: Requirements 3.3**
  
  - [ ]\* 5.6 Write property test for social link icons
    - **Property 7: Social link icons**
    - **Validates: Requirements 3.4**

- [ ] 6. Implement About section component
  - [x] 6.1 Create About component displaying journey, work preferences, and hobbies
    - Use shadcn/ui Card component for structure
    - Display three subsections with appropriate headings
    - Implement responsive text sizing
    - _Requirements: 4.1, 4.2, 4.3_
  
  - [ ]\* 6.2 Write unit tests for About component
    - Test that all three content areas are rendered
    - _Requirements: 4.1, 4.2, 4.3_

- [ ] 7. Implement Skills section component
  - [x] 7.1 Create Skills component with categorized skill display
    - Group skills by category (Frontend, Backend, Tools, Other)
    - Render each skill as shadcn/ui Badge component with icon
    - Implement responsive grid layout (4 columns desktop, 2 tablet, 1 mobile)
    - _Requirements: 5.1, 5.2, 5.3_
  
  - [ ]\* 7.2 Write property test for skills graphical rendering
    - **Property 8: Skills graphical rendering**
    - **Validates: Requirements 5.1**
  
  - [ ]\* 7.3 Write property test for skills categorization
    - **Property 9: Skills categorization**
    - **Validates: Requirements 5.2**
  
  - [ ]\* 7.4 Write property test for skill names display
    - **Property 10: Skill names display**
    - **Validates: Requirements 5.3**

- [ ] 8. Implement Education section component
  - [x] 8.1 Create Education component with conditional rendering
    - Conditionally render only if education data exists
    - Display education entries using shadcn/ui Card components
    - Show institution name, degree, and completion year for each entry
    - _Requirements: 6.1, 6.2_
  
  - [ ]\* 8.2 Write property test for education conditional rendering
    - **Property 11: Education section conditional rendering**
    - **Validates: Requirements 6.1**
  
  - [ ]\* 8.3 Write property test for education fields completeness
    - **Property 15: Education fields completeness**
    - **Validates: Requirements 6.2**

- [ ] 9. Implement Experience section component
  - [x] 9.1 Create Experience component with conditional rendering and chronological ordering
    - Conditionally render only if experience data exists
    - Sort experience entries in reverse chronological order
    - Display company name, role, and duration using shadcn/ui Card components
    - _Requirements: 7.1, 7.2, 7.3_
  
  - [ ]\* 9.2 Write property test for experience conditional rendering
    - **Property 12: Experience section conditional rendering**
    - **Validates: Requirements 7.1**
  
  - [ ]\* 9.3 Write property test for experience fields completeness
    - **Property 16: Experience fields completeness**
    - **Validates: Requirements 7.2**
  
  - [ ]\* 9.4 Write property test for experience chronological order
    - **Property 17: Experience chronological order**
    - **Validates: Requirements 7.3**

- [x] 10. Checkpoint - Ensure all section components render correctly
  - Verify all components render with sample data
  - Check responsive behavior at different breakpoints
  - Ask the user if questions arise

- [ ] 11. Implement ProjectCard component
  - [x] 11.1 Create ProjectCard component for project display
    - Use shadcn/ui Card component for structure
    - Display project image, name, and short description
    - Add "View More" button that links to project detail page
    - Implement hover effects
    - _Requirements: 8.2, 8.3_
  
  - [ ]\* 11.2 Write property test for project card completeness
    - **Property 18: Project card completeness**
    - **Validates: Requirements 8.2**
  
  - [ ]\* 11.3 Write property test for project card navigation
    - **Property 19: Project card navigation**
    - **Validates: Requirements 8.3**

- [ ] 12. Implement Projects section component
  - [x] 12.1 Create Projects component with responsive grid layout
    - Render ProjectCard components for all projects
    - Implement responsive grid (3 columns desktop, 2 tablet, 1 mobile)
    - Ensure minimum 3 projects are displayed
    - _Requirements: 8.1, 8.4_
  
  - [ ]\* 12.2 Write unit tests for Projects component
    - Test that at least 3 project cards are rendered
    - _Requirements: 8.1_
  
  - [ ]\* 12.3 Write property test for projects grid responsiveness
    - **Property 20: Projects grid responsiveness**
    - **Validates: Requirements 8.4**

- [ ] 13. Implement ProjectDetail page component
  - [~] 13.1 Create ProjectDetail page with comprehensive project information
    - Fetch project data based on URL parameter
    - Display technology stack as badges
    - Display description, challenges, and future improvements
    - Add external links to live project and GitHub repository (target="_blank")
    - Add back navigation button
    - Handle invalid project ID with error message
    - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8_
  
  - [ ]\* 13.2 Write unit tests for ProjectDetail page
    - Test rendering with valid project ID
    - Test error handling with invalid project ID
    - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5, 9.6_
  
  - [ ]\* 13.3 Write property test for project detail completeness
    - **Property 21: Project detail completeness**
    - **Validates: Requirements 9.1, 9.2, 9.3, 9.4, 9.5, 9.6**

- [ ] 14. Implement Contact section component
  - [x] 14.1 Create Contact component with contact information
    - Display email with mailto: link
    - Display phone with tel: link
    - Conditionally display WhatsApp with wa.me link
    - Use shadcn/ui Card component for structure
    - Add appropriate icons for each contact method
    - Ensure accessibility with proper semantic HTML
    - _Requirements: 10.1, 10.2, 10.3, 10.4, 10.5_
  
  - [ ]\* 14.2 Write unit tests for Contact component
    - Test that email and phone are rendered
    - Test WhatsApp conditional rendering
    - _Requirements: 10.1, 10.2, 10.3_
  
  - [ ]\* 14.3 Write property test for WhatsApp conditional rendering
    - **Property 13: WhatsApp conditional rendering**
    - **Validates: Requirements 10.3**
  
  - [ ]\* 14.4 Write property test for contact accessibility
    - **Property 22: Contact accessibility**
    - **Validates: Requirements 10.4**
  
  - [ ]\* 14.5 Write property test for email link behavior
    - **Property 23: Email link behavior**
    - **Validates: Requirements 10.5**

- [ ] 15. Implement Footer component
  - [x] 15.1 Create Footer component with simple design
    - Display copyright information
    - Optionally display additional social links
    - Style consistently with blackish theme
    - _Requirements: 11.1_
  
  - [ ]\* 15.2 Write property test for footer conditional rendering
    - **Property 14: Footer conditional rendering**
    - **Validates: Requirements 11.1**

- [ ] 16. Set up routing and create main pages
  - [x] 16.1 Configure React Router with routes
    - Create Home page component that includes all sections (Navbar, Hero, About, Skills, Education, Experience, Projects, Contact, Footer)
    - Configure route for main portfolio page (/)
    - Configure route for project detail page (/project/:projectId)
    - Implement smooth scroll behavior for anchor links
    - Update App.jsx to use Router
    - _Requirements: 1.2, 8.3_
  
  - [ ]\* 16.2 Write integration tests for routing
    - Test navigation from main page to project detail
    - Test back navigation from project detail to main page
    - _Requirements: 8.3_

- [ ] 17. Implement responsive design and test across breakpoints
  - [x] 17.1 Ensure all components are responsive
    - Test all components at mobile (< 768px), tablet (768-1023px), and desktop (≥ 1024px) breakpoints
    - Adjust layouts and spacing as needed
    - Ensure text remains readable at all sizes
    - _Requirements: 12.1, 12.2, 12.3, 12.4, 12.5_
  
  - [ ]\* 17.2 Write unit tests for responsive rendering
    - Test component rendering at specific viewport sizes (320px, 768px, 1024px, 1920px)
    - _Requirements: 12.1, 12.2, 12.3, 12.4_
  
  - [ ]\* 17.3 Write property test for component responsive adaptation
    - **Property 24: Component responsive adaptation**
    - **Validates: Requirements 12.5**

- [ ] 18. Implement accessibility features and color contrast
  - [-] 18.1 Add accessibility attributes and ensure WCAG compliance
    - Add alt text for all images
    - Add aria-labels for icon-only buttons
    - Ensure proper heading hierarchy (h1 → h2 → h3)
    - Verify keyboard navigation works for all interactive elements
    - Test color contrast ratios meet WCAG AA standards
    - _Requirements: 3.3, 10.4, 13.4_
  
  - [ ]\* 18.2 Write property test for color contrast compliance
    - **Property 25: Color contrast compliance**
    - **Validates: Requirements 13.4**
  
  - [ ]\* 18.3 Write accessibility tests using jest-axe
    - Test all components for automated accessibility violations
    - _Requirements: 3.3, 10.4, 13.4_

- [ ] 19. Final integration and polish
  - [~] 19.1 Wire all components together in Home page
    - Import and use portfolio data from portfolio-data.js
    - Ensure all sections are properly connected
    - Test smooth scrolling between sections
    - Verify all external links work correctly
    - _Requirements: All requirements_
  
  - [ ]\* 19.2 Add image optimization and lazy loading
    - Implement lazy loading for project images
    - Add fallback images for missing assets
    - _Requirements: 8.2, 9.1_
  
  - [ ]\* 19.3 Optimize performance
    - Implement code splitting for ProjectDetail page
    - Minimize bundle size
    - Test loading performance
    - _Requirements: 12.5_

- [~] 20. Final checkpoint - Ensure all tests pass and application is production-ready
  - Run all tests and verify they pass
  - Test the complete application flow
  - Ask the user if questions arise

## Notes

- Tasks marked with `\*` are optional and can be skipped for faster MVP development
- Each task references specific requirements for traceability
- Property tests validate universal correctness properties with 100 iterations each
- Unit tests validate specific examples and edge cases
- The implementation follows a component-by-component approach, building up to the complete application
- Testing is integrated throughout to catch errors early
- Checkpoints ensure incremental validation at key milestones
