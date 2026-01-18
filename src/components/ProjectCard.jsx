import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";

/**
 * ProjectCard Component
 *
 * Displays a project summary card with image, name, short description, and action buttons.
 * Features proper 2:1 aspect ratio for images (1200x600) and professional animations.
 * Links to the project detail page when the button is clicked.
 *
 * @param {Object} props - Component props
 * @param {Object} props.project - Project data object
 * @param {string} props.project.id - Unique project identifier
 * @param {string} props.project.name - Project name
 * @param {string} props.project.image - Project image URL
 * @param {string} props.project.shortDescription - Brief project description
 * @param {number} props.index - Card index for stagger animations
 *
 * Requirements: 8.2, 8.3
 */
const ProjectCard = ({ project, index }) => {
  // Color gradients for variety - cyan/teal theme
  const gradients = [
    "from-cyan-500 to-teal-500",
    "from-teal-500 to-emerald-500",
    "from-cyan-400 to-blue-500",
    "from-teal-400 to-cyan-500",
    "from-emerald-500 to-teal-500",
    "from-blue-500 to-cyan-500",
  ];

  const gradient = gradients[index % gradients.length];

  return (
    <Card className="group h-full overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-card">
      {/* Project Image - 2:1 aspect ratio (1200x600) */}
      <div
        className="relative overflow-hidden bg-muted"
        style={{ aspectRatio: "2/1" }}
      >
        <img
          src={project.image}
          alt={`${project.name} preview`}
          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
          onError={(e) => {
            // Fallback for missing images
            e.target.src =
              'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="1200" height="600"%3E%3Crect width="1200" height="600" fill="%23333"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" fill="%23999" font-family="sans-serif" font-size="32"%3EProject Image%3C/text%3E%3C/svg%3E';
          }}
        />

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Quick action buttons on hover */}
        <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors"
              aria-label="View live project"
            >
              <ExternalLink className="w-5 h-5 text-white" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors"
              aria-label="View GitHub repository"
            >
              <Github className="w-5 h-5 text-white" />
            </a>
          )}
        </div>

        {/* Gradient accent */}
        <div
          className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}
        />
      </div>

      {/* Project Content */}
      <CardContent className="p-5 md:p-6">
        {/* Technologies preview */}
        {project.technologies && project.technologies.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {project.technologies.slice(0, 3).map((tech, techIndex) => (
              <Badge
                key={techIndex}
                variant="secondary"
                className="text-xs px-2 py-0.5 bg-muted/50"
              >
                {tech}
              </Badge>
            ))}
            {project.technologies.length > 3 && (
              <Badge
                variant="secondary"
                className="text-xs px-2 py-0.5 bg-muted/50"
              >
                +{project.technologies.length - 3}
              </Badge>
            )}
          </div>
        )}

        {/* Title */}
        <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-1">
          {project.name}
        </h3>

        {/* Description */}
        <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-4 line-clamp-2">
          {project.shortDescription}
        </p>

        {/* View More Button */}
        <Button
          asChild
          className={`w-full bg-gradient-to-r ${gradient} hover:opacity-90 transition-opacity border-0 shadow-md`}
        >
          <Link
            to={`/project/${project.id}`}
            className="inline-flex items-center justify-center gap-2"
          >
            View Details
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
};

export default ProjectCard;
