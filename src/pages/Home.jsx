import About from "../components/About";
import Contact from "../components/Contact";
import Experience from "../components/Experience";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import PersonalLife from "../components/PersonalLife";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import SmoothScroll from "../components/SmoothScroll";
import { portfolioData } from "../data/portfolio-data";

/**
 * Home Page Component — Modern Editorial Personal Portfolio
 */
const Home = () => {
  return (
    <SmoothScroll>
      <div className="min-h-screen bg-background text-foreground editorial-grain">
        {/* Skip to main content link for screen readers */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          {/* Personal Branding & Minimalist Masthead */}
          <Hero
            name={portfolioData.name}
            designation={portfolioData.designation}
            tagline={portfolioData.tagline}
            location={portfolioData.location}
            availability={portfolioData.availability}
            photo={portfolioData.photo}
            resumeUrl={portfolioData.resumeUrl}
            socialLinks={portfolioData.socialLinks}
          />

          {/* Editorial About Spread */}
          <About
            journey={portfolioData.about.journey}
            workPreferences={portfolioData.about.workPreferences}
            hobbies={portfolioData.about.hobbies}
            pullQuote={portfolioData.about.pullQuote}
            highlights={portfolioData.about.highlights}
          />

          {/* Professional Journey Timeline */}
          <Experience experience={portfolioData.experience} />

          {/* Bento Grid: Featured Projects */}
          <Projects projects={portfolioData.projects} />

          {/* Bento Grid: Technical Toolkit */}
          <Skills skills={portfolioData.skills} />

          {/* Visual Storytelling: Travel & Personal Life */}
          <PersonalLife stories={portfolioData.lifeStories} />

          {/* Editorial Correspondence */}
          <Contact contact={portfolioData.contact} />
        </main>

        <Footer socialLinks={portfolioData.socialLinks} />
      </div>
    </SmoothScroll>
  );
};

export default Home;
