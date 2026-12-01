import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Lightbulb,
  Rocket,
  Sparkles,
} from "lucide-react";
import { motion as Motion } from "motion/react";
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { portfolioData } from "../data/portfolio-data";

/**
 * ProjectDetail Page Component — Editorial Case Study View
 */
const ProjectDetail = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const project = portfolioData.projects.find((p) => p.id === projectId);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [projectId]);

  const handleBackClick = () => {
    navigate("/", { replace: true });
    setTimeout(() => {
      const projectsSection = document.getElementById("projects");
      if (projectsSection) {
        projectsSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 100);
  };

  if (!project) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center px-4">
        <div className="text-center max-w-md space-y-5">
          <span className="editorial-kicker text-primary block">404 / Not Found</span>
          <h1 className="font-serif text-4xl font-normal">Project Not Found</h1>
          <p className="text-muted-foreground">
            The case study you&apos;re looking for doesn&apos;t exist or may
            have been moved.
          </p>
          <Button
            onClick={handleBackClick}
            size="lg"
            className="rounded-full px-6"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Portfolio
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground editorial-grain">
      {/* Top Minimal Bar */}
      <header className="sticky top-0 z-40 bg-background/85 backdrop-blur-md border-b border-border/80">
        <div className="container mx-auto max-w-5xl px-4 h-16 flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={handleBackClick}
            className="px-0 hover:bg-transparent font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Projects
          </Button>

          <span className="font-mono text-xs uppercase tracking-[0.14em] text-primary">
            Case Study
          </span>
        </div>
      </header>

      <main className="container mx-auto max-w-5xl px-4 py-12 sm:py-16 space-y-10">
        {/* Title & Actions */}
        <Motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="rounded-full font-mono text-[11px] font-normal bg-card border border-border/80 text-muted-foreground"
              >
                {tech}
              </Badge>
            ))}
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl leading-[0.98] font-normal text-foreground">
            {project.name}
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl leading-relaxed">
            {project.shortDescription}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Button asChild size="lg" className="rounded-full px-6">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2"
              >
                <ExternalLink className="h-4 w-4" />
                Live Project
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </Button>
            <Button
              variant="outline"
              asChild
              size="lg"
              className="rounded-full px-6"
            >
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2"
              >
                <Github className="h-4 w-4" />
                Source Code
              </a>
            </Button>
          </div>
        </Motion.div>

        {/* Preview Image */}
        <Motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="rounded-2xl overflow-hidden border border-border/80 bg-muted aspect-[2/1]"
        >
          <img
            src={project.image}
            alt={`${project.name} preview`}
            className="w-full h-full object-cover object-center"
            onError={(e) => {
              e.target.src =
                'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="1200" height="600"%3E%3Crect width="1200" height="600" fill="%2318181b"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" fill="%23a1a1aa" font-family="sans-serif" font-size="32"%3EProject Image%3C/text%3E%3C/svg%3E';
            }}
          />
        </Motion.div>

        {/* Overview */}
        <section className="rounded-2xl border border-border/80 bg-card/70 p-6 sm:p-8 space-y-4">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-primary">
            <Rocket className="w-4 h-4" />
            Overview
          </div>
          <h2 className="font-serif text-3xl font-normal text-foreground">
            About This Project
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
            {project.description}
          </p>
        </section>

        {/* Challenges & Roadmap Bento */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="rounded-2xl border border-border/80 bg-card/70 p-6 sm:p-8 space-y-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-primary">
              <Lightbulb className="w-4 h-4" />
              Engineering Challenges
            </div>
            <h2 className="font-serif text-3xl font-normal text-foreground">
              Obstacles Overcome
            </h2>
            <ul className="space-y-3">
              {project.challenges.map((challenge, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-background/70 border border-border/60"
                >
                  <CheckCircle2 className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                  <span className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {challenge}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-border/80 bg-card/70 p-6 sm:p-8 space-y-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-primary">
              <Sparkles className="w-4 h-4" />
              Next Iterations
            </div>
            <h2 className="font-serif text-3xl font-normal text-foreground">
              Future Plans
            </h2>
            <ul className="space-y-3">
              {project.futureImprovements.map((improvement, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-background/70 border border-border/60"
                >
                  <span className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {improvement}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </div>
  );
};

export default ProjectDetail;
