import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

/**
 * ProjectCard Component — Bento Grid Tile
 *
 * Supports featured (large bento span) and compact bento layouts
 * with crisp hairline borders and direct case-study links.
 */
const ProjectCard = ({ project, index, featured = false }) => {
  const issueNumber = String(index + 1).padStart(2, "0");

  return (
    <article
      className={`group h-full flex flex-col rounded-2xl border border-border/80 bg-card/80 hover:bg-card hover:border-primary/40 transition-all duration-300 overflow-hidden ${
        featured ? "lg:justify-between" : ""
      }`}
    >
      {/* Preview Image */}
      <div
        className={`relative overflow-hidden bg-muted border-b border-border/60 ${
          featured ? "aspect-[16/10]" : "aspect-[2/1]"
        }`}
      >
        <img
          src={project.image}
          alt={`${project.name} preview`}
          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
          onError={(e) => {
            e.target.src =
              'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="1200" height="600"%3E%3Crect width="1200" height="600" fill="%2318181b"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" fill="%23a1a1aa" font-family="sans-serif" font-size="28"%3EProject Preview%3C/text%3E%3C/svg%3E';
          }}
        />

        {/* Subtle editorial index pill */}
        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-background/85 backdrop-blur-sm border border-border/80 font-mono text-[11px] uppercase tracking-[0.14em] text-foreground">
          {featured ? `Featured · ${issueNumber}` : `Case · ${issueNumber}`}
        </div>

        {/* Quick external links */}
        <div className="absolute top-3 right-3 flex items-center gap-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="h-9 w-9 rounded-full bg-background/85 backdrop-blur-sm border border-border/80 flex items-center justify-center text-foreground hover:text-primary hover:border-primary transition-colors"
              aria-label={`View live ${project.name} project`}
            >
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="h-9 w-9 rounded-full bg-background/85 backdrop-blur-sm border border-border/80 flex items-center justify-center text-foreground hover:text-primary hover:border-primary transition-colors"
              aria-label={`View ${project.name} GitHub repository`}
            >
              <Github className="w-4 h-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
        <div>
          <h3
            className={`font-serif font-normal text-foreground group-hover:text-primary transition-colors mb-2 ${
              featured ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl"
            }`}
          >
            {project.name}
          </h3>

          <p
            className={`text-muted-foreground leading-relaxed ${
              featured ? "text-base line-clamp-3" : "text-sm sm:text-base line-clamp-2"
            }`}
          >
            {project.shortDescription}
          </p>

          {featured && project.description && (
            <p className="hidden lg:block mt-3 text-sm text-muted-foreground/85 leading-relaxed line-clamp-3">
              {project.description}
            </p>
          )}
        </div>

        <div className="space-y-4">
          {project.technologies && project.technologies.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {project.technologies
                .slice(0, featured ? 6 : 4)
                .map((tech, techIndex) => (
                  <Badge
                    key={techIndex}
                    variant="secondary"
                    className="rounded-full font-mono text-[11px] font-normal px-2.5 py-0.5 bg-background border border-border/70 text-muted-foreground"
                  >
                    {tech}
                  </Badge>
                ))}
              {project.technologies.length > (featured ? 6 : 4) && (
                <Badge
                  variant="secondary"
                  className="rounded-full font-mono text-[11px] font-normal px-2.5 py-0.5 bg-background border border-border/70 text-muted-foreground"
                >
                  +{project.technologies.length - (featured ? 6 : 4)}
                </Badge>
              )}
            </div>
          )}

          <div className="pt-3 border-t border-border/60 flex items-center justify-between">
            <Button
              asChild
              variant="ghost"
              className="px-0 h-auto font-mono text-xs uppercase tracking-[0.14em] text-foreground hover:text-primary hover:bg-transparent"
            >
              <Link
                to={`/project/${project.id}`}
                className="inline-flex items-center gap-2"
              >
                Read Case Study
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Button>

            <span className="font-mono text-[11px] text-muted-foreground">
              Full-Stack
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
