import { Code2, Layers, Server, Sparkles, Wrench } from "lucide-react";
import { motion as Motion } from "motion/react";

/**
 * Skills Component — Bento Grid Technical Toolkit
 */
const iconMap = {
  react: "devicon-react-original colored",
  javascript: "devicon-javascript-plain colored",
  typescript: "devicon-typescript-plain colored",
  html5: "devicon-html5-plain colored",
  css3: "devicon-css3-plain colored",
  tailwind: "devicon-tailwindcss-original colored",
  nextjs: "devicon-nextjs-plain",
  vue: "devicon-vuejs-plain colored",
  nodejs: "devicon-nodejs-plain colored",
  express: "devicon-express-original",
  python: "devicon-python-plain colored",
  django: "devicon-django-plain",
  postgresql: "devicon-postgresql-plain colored",
  mongodb: "devicon-mongodb-plain colored",
  graphql: "devicon-graphql-plain colored",
  git: "devicon-git-plain colored",
  docker: "devicon-docker-plain colored",
  vscode: "devicon-vscode-plain colored",
  figma: "devicon-figma-plain colored",
  jest: "devicon-jest-plain colored",
  webpack: "devicon-webpack-plain colored",
  aws: "devicon-amazonwebservices-plain-wordmark colored",
  vercel: "devicon-vercel-original",
  api: null,
};

const Skills = ({ skills }) => {
  if (!skills || skills.length === 0) {
    return null;
  }

  const groupedSkills = {
    frontend: skills.filter((skill) => skill.category === "frontend"),
    backend: skills.filter((skill) => skill.category === "backend"),
    tools: skills.filter((skill) => skill.category === "tools"),
    other: skills.filter((skill) => skill.category === "other"),
  };

  const categories = [
    {
      key: "frontend",
      title: "Frontend Architecture",
      shortTitle: "Frontend",
      icon: Code2,
      skills: groupedSkills.frontend,
      description: "Responsive interfaces, design systems & interactive motion",
      bentoSpan: "lg:col-span-7",
    },
    {
      key: "backend",
      title: "Backend & Data",
      shortTitle: "Backend",
      icon: Server,
      skills: groupedSkills.backend,
      description: "Scalable REST APIs, authentication & database modeling",
      bentoSpan: "lg:col-span-5",
    },
    {
      key: "tools",
      title: "Workflow & Tooling",
      shortTitle: "Tools",
      icon: Wrench,
      skills: groupedSkills.tools,
      description: "Version control, containers, UI prototyping & deployment",
      bentoSpan: "lg:col-span-7",
    },
    {
      key: "other",
      title: "Additional Craft",
      shortTitle: "Other",
      icon: Sparkles,
      skills: groupedSkills.other,
      description: "Supporting disciplines",
      bentoSpan: "lg:col-span-5",
    },
  ].filter((cat) => cat.skills.length > 0);

  return (
    <section
      id="skills"
      className="py-20 sm:py-28 px-4 border-b border-border/70"
      aria-labelledby="skills-heading"
    >
      <div className="container mx-auto max-w-6xl">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-16">
          <div>
            <span className="editorial-kicker text-primary block mb-3">
              04 / Technical Stack
            </span>
            <h2
              id="skills-heading"
              className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.02] tracking-tight text-foreground font-normal"
            >
              Skills &amp; <span className="italic text-primary">Toolkit</span>
            </h2>
          </div>

          <p className="text-muted-foreground max-w-md text-base leading-relaxed">
            Core technologies and developer tools organized across a clean Bento
            grid.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {categories.map((category, idx) => {
            const IconComponent = category.icon;

            return (
              <Motion.div
                key={category.key}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className={`${category.bentoSpan} rounded-2xl border border-border/80 bg-card/70 hover:bg-card p-6 sm:p-8 flex flex-col justify-between transition-colors`}
              >
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-primary mb-2">
                      <IconComponent className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{category.shortTitle}</span>
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl text-foreground font-normal">
                      {category.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {category.description}
                    </p>
                  </div>

                  <span className="font-mono text-xs text-muted-foreground">
                    {String(category.skills.length).padStart(2, "0")}
                  </span>
                </div>

                <div
                  className="grid grid-cols-2 sm:grid-cols-3 gap-3"
                  role="list"
                  aria-label={`${category.shortTitle} skills`}
                >
                  {category.skills.map((skill) => {
                    const deviconClass = iconMap[skill.icon];

                    return (
                      <div
                        key={skill.name}
                        data-testid="skill-badge"
                        role="listitem"
                        className="flex items-center gap-3 px-3.5 py-3 rounded-xl bg-background/80 border border-border/70 hover:border-primary/40 transition-colors group"
                      >
                        <div className="flex-shrink-0 w-7 h-7 flex items-center justify-center">
                          {deviconClass ? (
                            <i
                              className={`${deviconClass} text-xl`}
                              aria-hidden="true"
                            />
                          ) : (
                            <span className="w-6 h-6 rounded-md bg-primary/15 text-primary font-mono text-xs font-medium flex items-center justify-center">
                              {skill.name.charAt(0)}
                            </span>
                          )}
                        </div>
                        <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors truncate">
                          {skill.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </Motion.div>
            );
          })}

          {/* Editorial Craft Summary Bento Tile */}
          <Motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="lg:col-span-5 rounded-2xl border border-primary/30 bg-primary/5 p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-primary mb-3">
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Engineering Principle</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl text-foreground font-normal leading-snug mb-3">
                Built for clarity, speed, and real-world maintainability.
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                From component-driven React interfaces and TanStack Query data
                flows to JWT-secured Express &amp; MongoDB backends.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-primary/20 flex items-center justify-between font-mono text-xs uppercase tracking-[0.12em] text-primary">
              <span>MERN Stack · UI Systems</span>
              <span>Active</span>
            </div>
          </Motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
