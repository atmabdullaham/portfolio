# Design Document: Portfolio Website

## Overview

The portfolio website is a single-page React application (SPA) built with modern web technologies. It uses React.js for component architecture, shadcn/ui for consistent UI components, and React Router for navigation between the main portfolio view and individual project detail pages. The application follows a component-based architecture with clear separation between presentational and container components.

The design emphasizes responsive layouts using CSS Grid and Flexbox, ensuring optimal viewing experiences across all device sizes. The professional blackish theme is implemented through a centralized theming system using CSS variables, allowing for consistent styling throughout the application.

## Architecture

### High-Level Architecture

```mermaid
graph TD
    A[App Component] --> B[Router]
    B --> C[Main Portfolio Page]
    B --> D[Project Detail Page]
    C --> E[Navbar]
    C --> F[Hero Section]
    C --> G[About Section]
    C --> H[Skills Section]
    C --> I[Education Section]
    C --> J[Experience Section]
    C --> K[Projects Section]
    C --> L[Contact Section]
    C --> M[Footer]
    K --> N[Project Card]
    D --> O[Project Details Component]
```

### Technology Stack

- **Frontend Framework**: React.js 18+
- **UI Component Library**: shadcn/ui (built on Radix UI primitives)
- **Routing**: React Router v6
- **Styling**: Tailwind CSS (required by shadcn/ui)
- **Icons**: Lucide React (default for shadcn/ui)
- **Build Tool**: Vite
- **Type Safety**: TypeScript (recommended for production)

### Project Structure

```
portfolio-website/
├── src/
│   ├── components/
│   │   ├── ui/              # shadcn/ui components
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Education.tsx
│   │   ├── Experience.tsx
│   │   ├── Projects.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── pages/
│   │   ├── Home.tsx
│   │   └── ProjectDetail.tsx
│   ├── data/
│   │   └── portfolio-data.ts  # Centralized data
│   ├── lib/
│   │   └── utils.ts
│   ├── App.tsx
│   └── main.tsx
├── public/
│   ├── resume.pdf
│   └── images/
└── package.json
```

## Components and Interfaces

### Data Models

#### Portfolio Data Structure

```typescript
interface SocialLink {
  platform: 'github' | 'linkedin' | 'twitter' | 'facebook';
  url: string;
  icon: string;
}

interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'tools' | 'other';
  icon?: string;
}

interface Education {
  institution: string;
  degree: string;
  field?: string;
  startYear: number;
  endYear: number;
}

interface Experience {
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  description?: string;
}

interface Project {
  id: string;
  name: string;
  image: string;
  shortDescription: string;
  technologies: string[];
  description: string;
  liveUrl: string;
  githubUrl: string;
  challenges: string[];
  futureImprovements: string[];
}

interface ContactInfo {
  email: string;
  phone: string;
  whatsapp?: string;
}

interface PortfolioData {
  name: string;
  designation: string;
  photo: string;
  resumeUrl: string;
  socialLinks: SocialLink[];
  about: {
    journey: string;
    workPreferences: string;
    hobbies: string;
  };
  skills: Skill[];
  education?: Education[];
  experience?: Experience[];
  projects: Project[];
  contact: ContactInfo;
}
```

### Component Interfaces

#### Navbar Component

**Props**: None (uses internal state for mobile menu toggle)

**Behavior**:
- Renders navigation links for all sections
- Implements smooth scrolling to section anchors
- Displays hamburger menu on mobile (< 768px)
- Toggles mobile menu visibility on hamburger click
- Uses shadcn/ui Button and Sheet components

**Responsive Breakpoints**:
- Desktop (≥ 1024px): Horizontal navigation bar
- Tablet (768px - 1023px): Horizontal navigation bar with compact spacing
- Mobile (< 768px): Hamburger menu with slide-out drawer

#### Hero Component

**Props**:
```typescript
interface HeroProps {
  name: string;
  designation: string;
  photo: string;
  resumeUrl: string;
  socialLinks: SocialLink[];
}
```

**Behavior**:
- Displays professional photo with circular or rounded styling
- Renders designation with prominent typography
- Provides resume download button using shadcn/ui Button
- Renders social media links as icon buttons
- Uses CSS Grid for layout on desktop, Flexbox column on mobile

#### About Component

**Props**:
```typescript
interface AboutProps {
  journey: string;
  workPreferences: string;
  hobbies: string;
}
```

**Behavior**:
- Displays three subsections for journey, work preferences, and hobbies
- Uses shadcn/ui Card component for visual structure
- Implements responsive text sizing

#### Skills Component

**Props**:
```typescript
interface SkillsProps {
  skills: Skill[];
}
```

**Behavior**:
- Groups skills by category
- Renders each skill as a badge or card with icon
- Uses CSS Grid for responsive layout (4 columns desktop, 2 columns tablet, 1 column mobile)
- Uses shadcn/ui Badge component for skill display

#### Education Component

**Props**:
```typescript
interface EducationProps {
  education?: Education[];
}
```

**Behavior**:
- Conditionally renders only if education data exists
- Displays education entries in reverse chronological order
- Uses shadcn/ui Card component for each entry

#### Experience Component

**Props**:
```typescript
interface ExperienceProps {
  experience?: Experience[];
}
```

**Behavior**:
- Conditionally renders only if experience data exists
- Displays experience entries in reverse chronological order
- Uses shadcn/ui Card component for each entry

#### Projects Component

**Props**:
```typescript
interface ProjectsProps {
  projects: Project[];
}
```

**Behavior**:
- Renders grid of ProjectCard components
- Uses CSS Grid (3 columns desktop, 2 columns tablet, 1 column mobile)
- Ensures minimum of 3 projects displayed

#### ProjectCard Component

**Props**:
```typescript
interface ProjectCardProps {
  project: Project;
}
```

**Behavior**:
- Displays project image, name, and short description
- Renders "View More" button using shadcn/ui Button
- Links to project detail page using React Router Link
- Uses shadcn/ui Card component for structure
- Implements hover effects for interactivity

#### ProjectDetail Page

**Props**: Receives project ID from URL parameters

**Behavior**:
- Fetches project data based on URL parameter
- Displays comprehensive project information
- Renders technology stack as badges
- Displays challenges as list items
- Displays future improvements as list items
- Provides external links to live site and GitHub
- Includes back navigation button

#### Contact Component

**Props**:
```typescript
interface ContactProps {
  contact: ContactInfo;
}
```

**Behavior**:
- Displays email with mailto: link
- Displays phone number with tel: link
- Conditionally displays WhatsApp with wa.me link
- Uses shadcn/ui Card component for visual structure
- Implements icon + text layout for each contact method

#### Footer Component

**Props**: None

**Behavior**:
- Displays copyright information
- Optionally displays additional social links
- Uses minimal styling consistent with theme

## Data Models

### Centralized Data Management

All portfolio content is stored in a single TypeScript file (`src/data/portfolio-data.ts`) that exports a `portfolioData` object conforming to the `PortfolioData` interface. This approach:

- Centralizes content management
- Enables easy updates without touching component code
- Provides type safety for all data
- Simplifies future CMS integration

### Data Validation

While TypeScript provides compile-time type checking, runtime validation is not implemented in this design. All data is assumed to be valid and complete when provided in the portfolio-data.ts file.

### Image Asset Management

Images are stored in the `public/images/` directory and referenced by relative paths in the data file. This includes:
- Professional photo
- Project images
- Any additional visual assets

The resume PDF is stored in `public/resume.pdf` and referenced directly.

## Routing Strategy

### Route Configuration

```typescript
const routes = [
  {
    path: '/',
    element: <Home />
  },
  {
    path: '/project/:projectId',
    element: <ProjectDetail />
  }
];
```

### Navigation Behavior

**Main Portfolio Page (/)**: 
- Single-page layout with all sections
- Navbar links use anchor scrolling (smooth scroll to section IDs)
- Each section has a unique ID for anchor targeting

**Project Detail Page (/project/:projectId)**:
- Separate route for each project
- Project ID passed as URL parameter
- Back button returns to main page with scroll to Projects section

### Scroll Behavior

Implement smooth scrolling for anchor links:

```typescript
const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};
```

## Theming and Styling

### Color Scheme (Professional Blackish Theme)

Using CSS variables for consistent theming:

```css
:root {
  --background: 0 0% 8%;           /* #141414 - Dark background */
  --foreground: 0 0% 98%;          /* #FAFAFA - Light text */
  --card: 0 0% 12%;                /* #1F1F1F - Card background */
  --card-foreground: 0 0% 98%;     /* #FAFAFA - Card text */
  --primary: 0 0% 98%;             /* #FAFAFA - Primary accent */
  --primary-foreground: 0 0% 8%;   /* #141414 - Primary text */
  --secondary: 0 0% 20%;           /* #333333 - Secondary accent */
  --secondary-foreground: 0 0% 98%; /* #FAFAFA - Secondary text */
  --muted: 0 0% 20%;               /* #333333 - Muted background */
  --muted-foreground: 0 0% 70%;    /* #B3B3B3 - Muted text */
  --accent: 0 0% 20%;              /* #333333 - Accent background */
  --accent-foreground: 0 0% 98%;   /* #FAFAFA - Accent text */
  --border: 0 0% 25%;              /* #404040 - Border color */
  --input: 0 0% 25%;               /* #404040 - Input border */
  --ring: 0 0% 83%;                /* #D4D4D4 - Focus ring */
}
```

### Responsive Design Implementation

**Breakpoint Strategy**:
- Mobile: < 768px
- Tablet: 768px - 1023px
- Desktop: ≥ 1024px

**Layout Patterns**:
- Use CSS Grid for section layouts
- Use Flexbox for component-level layouts
- Implement mobile-first approach with min-width media queries

**Typography Scale**:
- Heading 1: 3rem (desktop) → 2rem (mobile)
- Heading 2: 2.5rem (desktop) → 1.75rem (mobile)
- Heading 3: 2rem (desktop) → 1.5rem (mobile)
- Body: 1rem (all sizes)

### shadcn/ui Component Usage

**Components to Install**:
- Button
- Card
- Badge
- Sheet (for mobile menu)
- Separator
- Avatar (for professional photo)

All components follow the blackish theme through the CSS variable system.

## State Management

### Component State

The application uses minimal state management:

**Navbar Component**:
- `isMobileMenuOpen`: boolean - Controls mobile menu visibility

**ProjectDetail Page**:
- `project`: Project | null - Stores fetched project data
- `loading`: boolean - Indicates data loading state

No global state management library (Redux, Zustand) is required due to the static nature of portfolio data.

## Performance Considerations

### Image Optimization

- Use WebP format for images with fallbacks
- Implement lazy loading for project images
- Optimize image dimensions for different screen sizes

### Code Splitting

- Implement route-based code splitting using React.lazy()
- Split ProjectDetail page from main bundle

```typescript
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
```

### Bundle Size

- Tree-shake unused shadcn/ui components
- Import only required Lucide icons
- Minimize third-party dependencies


## Correctness Properties

A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.

### Navigation Properties

**Property 1: Navigation link scrolling**
*For any* navigation link in the Navigation_Bar, clicking it should scroll to or navigate to the corresponding section on the page.
**Validates: Requirements 1.2**

**Property 2: Mobile menu toggle**
*For any* state of the mobile menu (open or closed), clicking the hamburger icon should toggle the menu to the opposite state.
**Validates: Requirements 1.4**

**Property 3: Responsive navbar accessibility**
*For any* viewport size (mobile, tablet, desktop), the Navigation_Bar should render and provide access to all navigation links.
**Validates: Requirements 1.5**

### Hero Section Properties

**Property 4: Resume download trigger**
*For any* Resume_Button click event, the Portfolio_System should trigger a download action with the correct resume file URL.
**Validates: Requirements 2.4**

### Social Links Properties

**Property 5: External links open in new tabs**
*For any* external link (social links, live project links, GitHub links), clicking the link should open the target URL in a new browser tab (target="_blank").
**Validates: Requirements 3.2, 9.7, 9.8**

**Property 6: Social link accessibility**
*For any* Social_Link button, the rendered element should have appropriate accessibility attributes (aria-label or accessible text).
**Validates: Requirements 3.3**

**Property 7: Social link icons**
*For any* Social_Link button, the rendered element should display an icon corresponding to the platform (GitHub, LinkedIn, Twitter, Facebook).
**Validates: Requirements 3.4**

### Skills Properties

**Property 8: Skills graphical rendering**
*For any* skill in the skills list, the skill should be rendered as a graphical component (badge, card, or icon).
**Validates: Requirements 5.1**

**Property 9: Skills categorization**
*For any* set of skills with categories, skills with the same category should be grouped together in the rendered output.
**Validates: Requirements 5.2**

**Property 10: Skill names display**
*For any* skill, the skill name should be present and visible in the rendered output.
**Validates: Requirements 5.3**

### Conditional Rendering Properties

**Property 11: Education section conditional rendering**
*For any* portfolio data, if education data exists and is non-empty, the Education_Section should render; if education data is absent or empty, the Education_Section should not render.
**Validates: Requirements 6.1**

**Property 12: Experience section conditional rendering**
*For any* portfolio data, if experience data exists and is non-empty, the Experience_Section should render; if experience data is absent or empty, the Experience_Section should not render.
**Validates: Requirements 7.1**

**Property 13: WhatsApp conditional rendering**
*For any* contact data, if a WhatsApp number is provided, the Contact_Section should display the WhatsApp contact option; if no WhatsApp number is provided, the WhatsApp option should not render.
**Validates: Requirements 10.3**

**Property 14: Footer conditional rendering**
*For any* portfolio configuration, if a footer is included in the design, the Footer component should render at the bottom of the page.
**Validates: Requirements 11.1**

### Data Display Properties

**Property 15: Education fields completeness**
*For any* education entry displayed in the Education_Section, the rendered output should include the institution name, degree, and completion year.
**Validates: Requirements 6.2**

**Property 16: Experience fields completeness**
*For any* experience entry displayed in the Experience_Section, the rendered output should include the company name, role, and duration.
**Validates: Requirements 7.2**

**Property 17: Experience chronological order**
*For any* list of experience entries, the rendered Experience_Section should display entries in reverse chronological order (most recent first).
**Validates: Requirements 7.3**

### Project Properties

**Property 18: Project card completeness**
*For any* project displayed as a Project_Card, the card should include the project name, project image, and a "View More" button.
**Validates: Requirements 8.2**

**Property 19: Project card navigation**
*For any* Project_Card "View More" button, clicking it should navigate to the Project_Detail_Page with the correct project ID in the URL.
**Validates: Requirements 8.3**

**Property 20: Projects grid responsiveness**
*For any* viewport size, the Projects_Section should display projects in a grid layout with column count appropriate to the screen size (3 columns desktop, 2 columns tablet, 1 column mobile).
**Validates: Requirements 8.4**

**Property 21: Project detail completeness**
*For any* project displayed on the Project_Detail_Page, the page should include all required fields: technology stack, description, live project link, GitHub repository link, challenges, and future improvements.
**Validates: Requirements 9.1, 9.2, 9.3, 9.4, 9.5, 9.6**

### Contact Properties

**Property 22: Contact accessibility**
*For any* contact information displayed in the Contact_Section, the rendered elements should have appropriate accessibility attributes and semantic HTML (mailto: for email, tel: for phone).
**Validates: Requirements 10.4**

**Property 23: Email link behavior**
*For any* email address in the Contact_Section, clicking it should trigger a mailto: link with the email address pre-filled.
**Validates: Requirements 10.5**

### Responsive Design Properties

**Property 24: Component responsive adaptation**
*For any* component in the Portfolio_System, when the viewport size changes across breakpoints (mobile, tablet, desktop), the component should adapt its layout appropriately without rendering errors.
**Validates: Requirements 12.5**

### Accessibility Properties

**Property 25: Color contrast compliance**
*For any* text element in the Portfolio_System, the contrast ratio between text color and background color should meet WCAG AA standards (minimum 4.5:1 for normal text, 3:1 for large text).
**Validates: Requirements 13.4**


## Error Handling

### Missing Data Handling

**Education and Experience Sections**:
- Gracefully handle missing optional data (education, experience)
- Conditionally render sections only when data exists
- No error messages needed for intentionally omitted sections

**Project Data**:
- Validate that at least 3 projects exist in portfolio data
- If project count < 3, log warning to console during development
- Display all available projects regardless of count

**Image Loading**:
- Provide fallback for failed image loads
- Use alt text for all images for accessibility
- Consider placeholder images for missing project images

### Navigation Errors

**Invalid Project ID**:
- When navigating to /project/:projectId with invalid ID
- Display "Project not found" message
- Provide button to return to main portfolio page
- Log error to console for debugging

**Scroll Target Missing**:
- When clicking navigation link for non-existent section
- Fail silently (no scroll action)
- Log warning to console

### External Link Failures

**Broken External Links**:
- No client-side validation of external URLs
- Rely on browser's default behavior for broken links
- Ensure all external links have target="_blank" and rel="noopener noreferrer" for security

### Responsive Rendering

**Unsupported Viewport Sizes**:
- Design should gracefully handle viewport sizes outside typical ranges
- Use min/max width constraints to prevent extreme layouts
- Test at extreme sizes (< 320px, > 2560px)

### Browser Compatibility

**Target Browsers**:
- Modern browsers with ES6+ support
- Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- No IE11 support required

**Fallbacks**:
- Use CSS Grid with Flexbox fallbacks where needed
- Ensure smooth-scroll polyfill for older browsers if needed

## Testing Strategy

### Overview

The testing strategy employs a dual approach combining unit tests for specific examples and edge cases with property-based tests for universal correctness properties. This ensures comprehensive coverage while avoiding redundant test cases.

### Unit Testing

**Purpose**: Verify specific examples, edge cases, and integration points

**Framework**: Vitest + React Testing Library

**Focus Areas**:

1. **Component Rendering Examples**:
   - Test that Navbar renders with all expected links
   - Test that Hero section displays with provided data
   - Test that minimum 3 projects are displayed
   - Test that Contact section displays email and phone
   - Test responsive breakpoints at specific viewport sizes (320px, 768px, 1024px, 1920px)

2. **Edge Cases**:
   - Empty education array (section should not render)
   - Empty experience array (section should not render)
   - Missing WhatsApp number (WhatsApp option should not render)
   - Invalid project ID in URL (should show error message)
   - Missing project image (should show fallback)

3. **Integration Tests**:
   - Test navigation from main page to project detail page
   - Test back navigation from project detail to main page
   - Test smooth scrolling behavior on navigation click
   - Test mobile menu open/close interaction

**Example Unit Test Structure**:

```typescript
describe('Hero Component', () => {
  it('should render designation, photo, and resume button', () => {
    const props = {
      name: 'John Doe',
      designation: 'Frontend Developer',
      photo: '/images/photo.jpg',
      resumeUrl: '/resume.pdf',
      socialLinks: []
    };
    
    render(<Hero {...props} />);
    
    expect(screen.getByText('Frontend Developer')).toBeInTheDocument();
    expect(screen.getByRole('img')).toHaveAttribute('src', '/images/photo.jpg');
    expect(screen.getByRole('link', { name: /resume/i })).toHaveAttribute('href', '/resume.pdf');
  });
});
```

### Property-Based Testing

**Purpose**: Verify universal properties across all valid inputs

**Framework**: fast-check (JavaScript property-based testing library)

**Configuration**: Minimum 100 iterations per property test

**Tagging Convention**: Each property test must include a comment referencing the design document property:
```typescript
// Feature: portfolio-website, Property 1: Navigation link scrolling
```

**Property Test Implementation**:

Each correctness property from the design document should be implemented as a single property-based test. The test should:
1. Generate random valid inputs using fast-check arbitraries
2. Execute the operation or render the component
3. Assert that the property holds for all generated inputs

**Example Property Test Structure**:

```typescript
import fc from 'fast-check';

// Feature: portfolio-website, Property 8: Skills graphical rendering
describe('Skills Component Properties', () => {
  it('should render all skills as graphical components', () => {
    fc.assert(
      fc.property(
        fc.array(fc.record({
          name: fc.string({ minLength: 1 }),
          category: fc.constantFrom('frontend', 'backend', 'tools', 'other'),
          icon: fc.option(fc.string())
        }), { minLength: 1, maxLength: 20 }),
        (skills) => {
          const { container } = render(<Skills skills={skills} />);
          
          // Each skill should be rendered as a badge or card
          const skillElements = container.querySelectorAll('[data-testid="skill-badge"]');
          expect(skillElements.length).toBe(skills.length);
          
          // Each skill name should be present
          skills.forEach(skill => {
            expect(screen.getByText(skill.name)).toBeInTheDocument();
          });
        }
      ),
      { numRuns: 100 }
    );
  });
});
```

**Arbitraries for Portfolio Data**:

Create custom fast-check arbitraries for portfolio data types:

```typescript
const socialLinkArbitrary = fc.record({
  platform: fc.constantFrom('github', 'linkedin', 'twitter', 'facebook'),
  url: fc.webUrl(),
  icon: fc.string()
});

const projectArbitrary = fc.record({
  id: fc.uuid(),
  name: fc.string({ minLength: 1, maxLength: 50 }),
  image: fc.webUrl(),
  shortDescription: fc.string({ minLength: 10, maxLength: 200 }),
  technologies: fc.array(fc.string({ minLength: 1 }), { minLength: 1, maxLength: 10 }),
  description: fc.string({ minLength: 50, maxLength: 1000 }),
  liveUrl: fc.webUrl(),
  githubUrl: fc.webUrl(),
  challenges: fc.array(fc.string({ minLength: 10 }), { minLength: 1, maxLength: 5 }),
  futureImprovements: fc.array(fc.string({ minLength: 10 }), { minLength: 1, maxLength: 5 })
});
```

### Property Test Coverage

**Properties to Implement** (25 total):

1. Navigation link scrolling (Property 1)
2. Mobile menu toggle (Property 2)
3. Responsive navbar accessibility (Property 3)
4. Resume download trigger (Property 4)
5. External links open in new tabs (Property 5)
6. Social link accessibility (Property 6)
7. Social link icons (Property 7)
8. Skills graphical rendering (Property 8)
9. Skills categorization (Property 9)
10. Skill names display (Property 10)
11. Education section conditional rendering (Property 11)
12. Experience section conditional rendering (Property 12)
13. WhatsApp conditional rendering (Property 13)
14. Footer conditional rendering (Property 14)
15. Education fields completeness (Property 15)
16. Experience fields completeness (Property 16)
17. Experience chronological order (Property 17)
18. Project card completeness (Property 18)
19. Project card navigation (Property 19)
20. Projects grid responsiveness (Property 20)
21. Project detail completeness (Property 21)
22. Contact accessibility (Property 22)
23. Email link behavior (Property 23)
24. Component responsive adaptation (Property 24)
25. Color contrast compliance (Property 25)

### Test Organization

```
src/
├── components/
│   ├── __tests__/
│   │   ├── Navbar.test.tsx          # Unit tests
│   │   ├── Navbar.properties.test.tsx  # Property tests
│   │   ├── Hero.test.tsx
│   │   ├── Hero.properties.test.tsx
│   │   ├── Skills.test.tsx
│   │   ├── Skills.properties.test.tsx
│   │   └── ...
│   └── ...
└── ...
```

### Accessibility Testing

**Tools**:
- jest-axe for automated accessibility testing
- Manual testing with screen readers (NVDA, JAWS)
- Keyboard navigation testing

**Focus Areas**:
- All interactive elements keyboard accessible
- Proper heading hierarchy (h1 → h2 → h3)
- Alt text for all images
- ARIA labels for icon-only buttons
- Color contrast compliance (Property 25)

### Visual Regression Testing

**Optional Enhancement**:
- Use Playwright or Chromatic for visual regression testing
- Capture screenshots at different viewport sizes
- Compare against baseline images

### Performance Testing

**Metrics to Monitor**:
- First Contentful Paint (FCP) < 1.5s
- Largest Contentful Paint (LCP) < 2.5s
- Time to Interactive (TTI) < 3.5s
- Bundle size < 200KB (gzipped)

**Tools**:
- Lighthouse CI for automated performance audits
- Bundle analyzer to identify large dependencies

### Test Execution

**Development**:
```bash
npm run test          # Run all tests
npm run test:watch    # Watch mode for development
npm run test:coverage # Generate coverage report
```

**CI/CD**:
- Run all tests on every pull request
- Require 80% code coverage minimum
- Run Lighthouse audits on preview deployments

### Testing Balance

- **Unit tests**: Focus on specific examples and edge cases (approximately 30-40 tests)
- **Property tests**: Focus on universal properties across all inputs (25 tests, 100 iterations each = 2,500 test cases)
- Together, these provide comprehensive coverage without excessive redundancy
- Property tests handle the bulk of input variation, allowing unit tests to focus on specific scenarios and integration points
