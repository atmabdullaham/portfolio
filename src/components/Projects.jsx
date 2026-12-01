import { motion as Motion } from "motion/react";
import ProjectCard from "./ProjectCard";

/**
 * Projects Component — Asymmetric Bento Grid Showcase
 */
const Projects = ({ projects }) => {
  if (!projects || projects.length === 0) {
    return null;
  }

  return (
    <section
      id="projects"
      className="py-20 sm:py-28 px-4 border-b border-border/70"
      aria-labelledby="projects-heading"
    >
      <div className="container mx-auto max-w-6xl">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-16">
          <div>
            <span className="editorial-kicker text-primary block mb-3">
              03 / Selected Work
            </span>
            <h2
              id="projects-heading"
              className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.02] tracking-tight text-foreground font-normal"
            >
              Featured <span className="italic text-primary">Projects</span>
            </h2>
          </div>

          <p className="text-muted-foreground max-w-md text-base leading-relaxed">
            Production full-stack builds presented in a modular Bento layout—click
            any case study to inspect challenges and architecture.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          role="list"
          aria-label="Portfolio projects"
        >
          {projects.map((project, index) => {
            const isFeatured = index === 0;
            const bentoPlacement = isFeatured
              ? "lg:col-span-7 lg:row-span-2"
              : "lg:col-span-5";

            return (
              <Motion.div
                key={project.id}
                role="listitem"
                className={bentoPlacement}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <ProjectCard
                  project={project}
                  index={index}
                  featured={isFeatured}
                />
              </Motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
