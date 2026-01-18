import { Code2, Server, Sparkles, Wrench } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

/**
 * Skills Component
 *
 * Displays skills in a categorized, visual format with technology logos.
 * Features:
 * - Groups skills by category (Frontend, Backend, Tools, Other)
 * - Renders each skill with its technology logo from devicon CDN
 * - Responsive grid layout (4 columns desktop, 2 tablet, 1 mobile)
 * - Visual appeal and readability at all screen sizes
 *
 * Requirements: 5.1, 5.2, 5.3
 */

// Map skill icon names to devicon class names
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
  api: null, // No devicon for REST APIs
};

// Category gradient colors - consistent cyan/teal theme
const categoryColors = {
  frontend: "from-cyan-500 to-teal-500",
  backend: "from-teal-500 to-emerald-500",
  tools: "from-cyan-400 to-blue-500",
  other: "from-teal-400 to-cyan-500",
};

const Skills = ({ skills }) => {
  // Group skills by category
  const groupedSkills = {
    frontend: skills.filter((skill) => skill.category === "frontend"),
    backend: skills.filter((skill) => skill.category === "backend"),
    tools: skills.filter((skill) => skill.category === "tools"),
    other: skills.filter((skill) => skill.category === "other"),
  };

  // Category configuration with icons and display names
  const categories = [
    {
      key: "frontend",
      title: "Frontend",
      icon: Code2,
      skills: groupedSkills.frontend,
      description: "Building beautiful user interfaces",
    },
    {
      key: "backend",
      title: "Backend",
      icon: Server,
      skills: groupedSkills.backend,
      description: "Powering robust applications",
    },
    {
      key: "tools",
      title: "Tools",
      icon: Wrench,
      skills: groupedSkills.tools,
      description: "Streamlining development workflow",
    },
    {
      key: "other",
      title: "Other",
      icon: Sparkles,
      skills: groupedSkills.other,
      description: "Additional expertise",
    },
  ];

  // Filter out empty categories
  const visibleCategories = categories.filter((cat) => cat.skills.length > 0);

  return (
    <>
      {/* Devicon CDN for technology logos */}
      <link
        rel="stylesheet"
        type="text/css"
        href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
      />

      <section
        id="skills"
        className="py-16 sm:py-20 md:py-24 px-4 bg-gradient-to-b from-background to-muted/30"
        aria-labelledby="skills-heading"
      >
        <div className="container mx-auto max-w-6xl">
          {/* Section Header */}
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium bg-primary/10 text-primary rounded-full">
              Skills
            </span>
            <h2
              id="skills-heading"
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4"
            >
              Skills & Technologies
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              My technical toolkit for building modern web applications
            </p>
          </div>

          {/* Skills Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
            {visibleCategories.map((category) => {
              const IconComponent = category.icon;
              const gradientColor = categoryColors[category.key];

              return (
                <Card
                  key={category.key}
                  className="group relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Card Header with Icon and Title */}
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-4 mb-1">
                      <div
                        className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${gradientColor} shadow-lg`}
                      >
                        <IconComponent
                          className="w-6 h-6 text-white"
                          aria-hidden="true"
                        />
                      </div>
                      <div>
                        <CardTitle className="text-xl sm:text-2xl font-bold">
                          {category.title}
                        </CardTitle>
                        <p className="text-sm text-muted-foreground">
                          {category.description}
                        </p>
                      </div>
                    </div>
                  </CardHeader>

                  {/* Card Content with Skills */}
                  <CardContent className="pt-4">
                    <div
                      className="grid grid-cols-2 sm:grid-cols-3 gap-3"
                      role="list"
                      aria-label={`${category.title} skills`}
                    >
                      {category.skills.map((skill) => {
                        const deviconClass = iconMap[skill.icon];

                        return (
                          <div
                            key={skill.name}
                            className="flex items-center gap-3 p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors group/skill"
                            data-testid="skill-badge"
                            role="listitem"
                          >
                            {/* Technology Logo */}
                            <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center">
                              {deviconClass ? (
                                <i
                                  className={`${deviconClass} text-2xl`}
                                  aria-hidden="true"
                                />
                              ) : (
                                <div
                                  className={`w-6 h-6 rounded bg-gradient-to-br ${gradientColor} flex items-center justify-center`}
                                >
                                  <span className="text-white text-xs font-bold">
                                    {skill.name.charAt(0)}
                                  </span>
                                </div>
                              )}
                            </div>
                            {/* Skill Name */}
                            <span className="text-sm font-medium text-foreground group-hover/skill:text-primary transition-colors">
                              {skill.name}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>

                  {/* Decorative gradient overlay on hover */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${gradientColor} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`}
                  />
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default Skills;
