import About from "../components/About";
import Contact from "../components/Contact";
import Experience from "../components/Experience";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import SmoothScroll from "../components/SmoothScroll";
import { portfolioData } from "../data/portfolio-data";

/**
 * Home Page Component
 *
 * Main portfolio page that includes all sections:
 * - Navbar (sticky navigation)
 * - Hero Section (introduction and professional photo)
 * - About Section (journey, work preferences, hobbies)
 * - Skills Section (categorized skills display)
 * - Education Section (conditional rendering)
 * - Experience Section (conditional rendering)
 * - Projects Section (project cards grid)
 * - Contact Section (contact information)
 * - Footer (simple footer with social links)
 *
 * Each section has a unique ID for anchor navigation from the navbar.
 * Uses Lenis for smooth scrolling experience.
 *
 * Requirements: 1.2, 8.3
 */
const Home = () => {
  return (
    <SmoothScroll>
      <div className="min-h-screen bg-background text-foreground">
        {/* Skip to main content link for screen readers */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
        >
          Skip to main content
        </a>

        <Navbar />

        {/* Main content wrapper */}
        <main id="main-content">
          {/* Hero Section */}
          <Hero
            name={portfolioData.name}
            designation={portfolioData.designation}
            photo={portfolioData.photo}
            resumeUrl={portfolioData.resumeUrl}
            socialLinks={portfolioData.socialLinks}
          />

          {/* About Section */}
          <About
            journey={portfolioData.about.journey}
            workPreferences={portfolioData.about.workPreferences}
            hobbies={portfolioData.about.hobbies}
          />

          {/* Skills Section */}
          <Skills skills={portfolioData.skills} />

          {/* Education Section */}
          {/* <Education education={portfolioData.education} /> */}

          {/* Experience Section */}
          <Experience experience={portfolioData.experience} />

          {/* Projects Section */}
          <Projects projects={portfolioData.projects} />

          {/* Contact Section */}
          <Contact contact={portfolioData.contact} />
        </main>

        {/* Footer */}
        <Footer socialLinks={portfolioData.socialLinks} />
      </div>
    </SmoothScroll>
  );
};

export default Home;
