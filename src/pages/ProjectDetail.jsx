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
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { portfolioData } from "../data/portfolio-data";

/**
 * ProjectDetail Page Component
 *
 * Displays comprehensive information about a specific project including:
 * - Technology stack as badges
 * - Detailed project description
 * - External links to live project and GitHub repository
 * - Challenges faced during development
 * - Future improvements and plans
 * - Back navigation button
 *
 * Features motion animations and professional design.
 * Handles invalid project IDs with error message and navigation back to main page.
 *
 * Requirements: 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8
 */
const ProjectDetail = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Find project by ID
    const foundProject = portfolioData.projects.find((p) => p.id === projectId);
    setProject(foundProject);
    setLoading(false);
    // Scroll to top on page load
    window.scrollTo(0, 0);
  }, [projectId]);

  const handleBackClick = () => {
    navigate("/", { replace: true });
    // Scroll to projects section after navigation
    setTimeout(() => {
      const projectsSection = document.getElementById("projects");
      if (projectsSection) {
        projectsSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 100);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading project details...</p>
        </motion.div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <motion.div
          className="text-center max-w-md mx-auto px-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">😕</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Project Not Found
          </h1>
          <p className="text-muted-foreground mb-8">
            The project you're looking for doesn't exist or may have been
            removed.
          </p>
          <Button
            onClick={handleBackClick}
            size="lg"
            className="inline-flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Portfolio
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section with Image */}
      <div className="relative">
        {/* Project Image - Full width with 2:1 aspect ratio */}
        <div
          className="relative w-full overflow-hidden bg-muted"
          style={{ aspectRatio: "2/1", maxHeight: "500px" }}
        >
          <motion.img
            src={project.image}
            alt={`${project.name} preview`}
            className="w-full h-full object-cover object-center"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8 }}
            onError={(e) => {
              e.target.src =
                'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="1200" height="600"%3E%3Crect width="1200" height="600" fill="%23333"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" fill="%23999" font-family="sans-serif" font-size="32"%3EProject Image%3C/text%3E%3C/svg%3E';
            }}
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        </div>

        {/* Back button - floating */}
        <motion.div
          className="absolute top-4 md:top-6 left-4 md:left-6 z-10"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Button
            variant="secondary"
            onClick={handleBackClick}
            className="inline-flex items-center gap-2 shadow-lg backdrop-blur-sm bg-background/80 hover:bg-background"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Back to Portfolio</span>
          </Button>
        </motion.div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 -mt-20 md:-mt-32 relative z-10 max-w-5xl pb-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Project Header Card */}
          <motion.div variants={itemVariants}>
            <Card className="border-0 shadow-2xl mb-8">
              <CardContent className="p-6 md:p-10">
                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, index) => (
                    <Badge
                      key={index}
                      className="bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                {/* Title */}
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight">
                  {project.name}
                </h1>

                {/* Short Description */}
                <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
                  {project.shortDescription}
                </p>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild size="lg" className="shadow-lg">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2"
                    >
                      <ExternalLink className="h-5 w-5" />
                      View Live Project
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </Button>
                  <Button variant="outline" asChild size="lg">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2"
                    >
                      <Github className="h-5 w-5" />
                      View Source Code
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Project Description */}
          <motion.div variants={itemVariants}>
            <Card className="border-0 shadow-lg mb-8 overflow-hidden">
              <div className="h-1 bg-gradient-to-r from-cyan-500 to-teal-500" />
              <CardContent className="p-6 md:p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center">
                    <Rocket className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-xl md:text-2xl font-bold">
                    About This Project
                  </h2>
                </div>
                <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                  {project.description}
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Two Column Layout for Challenges and Improvements */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Challenges */}
            <motion.div variants={itemVariants}>
              <Card className="border-0 shadow-lg h-full overflow-hidden">
                <div className="h-1 bg-gradient-to-r from-teal-500 to-emerald-500" />
                <CardContent className="p-6 md:p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center">
                      <Lightbulb className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl md:text-2xl font-bold">
                        Challenges
                      </h2>
                      <p className="text-sm text-muted-foreground">
                        Obstacles overcome
                      </p>
                    </div>
                  </div>
                  <ul className="space-y-4">
                    {project.challenges.map((challenge, index) => (
                      <motion.li
                        key={index}
                        className="flex items-start gap-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                      >
                        <CheckCircle2 className="w-5 h-5 text-teal-500 mt-0.5 flex-shrink-0" />
                        <p className="text-muted-foreground leading-relaxed">
                          {challenge}
                        </p>
                      </motion.li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            {/* Future Improvements */}
            <motion.div variants={itemVariants}>
              <Card className="border-0 shadow-lg h-full overflow-hidden">
                <div className="h-1 bg-gradient-to-r from-cyan-400 to-blue-500" />
                <CardContent className="p-6 md:p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl md:text-2xl font-bold">
                        Future Plans
                      </h2>
                      <p className="text-sm text-muted-foreground">
                        Upcoming improvements
                      </p>
                    </div>
                  </div>
                  <ul className="space-y-4">
                    {project.futureImprovements.map((improvement, index) => (
                      <motion.li
                        key={index}
                        className="flex items-start gap-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                      >
                        <div className="w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center mt-0.5 flex-shrink-0">
                          <div className="w-2 h-2 rounded-full bg-cyan-500" />
                        </div>
                        <p className="text-muted-foreground leading-relaxed">
                          {improvement}
                        </p>
                      </motion.li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Bottom Navigation */}
          <motion.div className="mt-12 text-center" variants={itemVariants}>
            <Card className="inline-block border-0 bg-gradient-to-r from-cyan-500/10 via-teal-500/5 to-cyan-500/10 shadow-lg">
              <CardContent className="p-6 md:p-8 flex flex-col sm:flex-row items-center gap-4">
                <p className="text-muted-foreground">
                  Interested in this project or want to collaborate?
                </p>
                <div className="flex gap-3">
                  <Button onClick={handleBackClick} variant="outline">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back
                  </Button>
                  <Button asChild>
                    <a href="/#contact">Let's Talk</a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProjectDetail;
