import { Briefcase, Building2, Calendar, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { Card, CardContent } from "./ui/card";

/**
 * Experience Component
 *
 * Displays professional work experience with timeline design and animations.
 * Features:
 * - Conditionally renders only if experience data exists
 * - Sorts experience entries in reverse chronological order (most recent first)
 * - Timeline-style layout with connecting line
 * - Motion animations for engaging presentation
 * - Responsive layout that adapts to all screen sizes
 *
 * Requirements: 7.1, 7.2, 7.3
 */
const Experience = ({ experience }) => {
  // Conditional rendering: only render if experience data exists and is non-empty
  if (!experience || experience.length === 0) {
    return null;
  }

  /**
   * Sort experiences in reverse chronological order (most recent first)
   * Handles "Present" as the most recent date
   */
  const sortedExperience = [...experience].sort((a, b) => {
    // Handle "Present" as the most recent date
    const endDateA = a.endDate === "Present" ? new Date() : new Date(a.endDate);
    const endDateB = b.endDate === "Present" ? new Date() : new Date(b.endDate);

    // Sort in descending order (most recent first)
    return endDateB - endDateA;
  });

  /**
   * Format date range for display
   * Converts "2022-01" to "Jan 2022" and handles "Present"
   */
  const formatDateRange = (startDate, endDate) => {
    const formatDate = (dateStr) => {
      if (dateStr === "Present") return "Present";

      const [year, month] = dateStr.split("-");
      const monthNames = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ];
      return `${monthNames[parseInt(month) - 1]} ${year}`;
    };

    return `${formatDate(startDate)} - ${formatDate(endDate)}`;
  };

  /**
   * Calculate duration between dates
   */
  const calculateDuration = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = endDate === "Present" ? new Date() : new Date(endDate);

    const months =
      (end.getFullYear() - start.getFullYear()) * 12 +
      (end.getMonth() - start.getMonth());
    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;

    if (years === 0) return `${remainingMonths} mo`;
    if (remainingMonths === 0) return `${years} yr${years > 1 ? "s" : ""}`;
    return `${years} yr${years > 1 ? "s" : ""} ${remainingMonths} mo`;
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  return (
    <section
      id="experience"
      className="relative py-16 sm:py-20 md:py-24 px-4 overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-0 w-72 h-72 bg-teal-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto max-w-5xl">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium bg-primary/10 text-primary rounded-full">
            Experience
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Professional{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
              Journey
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            Building expertise through meaningful work experiences
          </p>
        </motion.div>

        {/* Experience Timeline */}
        <motion.div
          className="relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Timeline line - hidden on mobile */}
          <div className="hidden md:block absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-teal-500/30 to-transparent" />

          {/* Experience Entries */}
          <div className="space-y-6 md:space-y-8">
            {sortedExperience.map((exp, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="relative"
              >
                {/* Timeline dot - hidden on mobile */}
                <div className="hidden md:flex absolute left-8 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-r from-cyan-500 to-teal-500 shadow-lg shadow-cyan-500/30 z-10 items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-background" />
                </div>

                {/* Current position indicator */}
                {exp.endDate === "Present" && (
                  <div className="hidden md:block absolute left-8 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-r from-cyan-500 to-teal-500 animate-ping z-0" />
                )}

                {/* Card */}
                <Card className="group md:ml-16 border-0 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-1 overflow-hidden">
                  {/* Gradient accent line */}
                  <div className="h-1 bg-gradient-to-r from-cyan-500 to-teal-500" />

                  <CardContent className="p-5 md:p-8">
                    <div className="flex flex-col lg:flex-row lg:items-start gap-4 lg:gap-6">
                      {/* Company Icon */}
                      <div className="flex-shrink-0">
                        <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-teal-500/20 flex items-center justify-center group-hover:from-cyan-500/30 group-hover:to-teal-500/30 transition-colors">
                          <Building2 className="w-7 h-7 md:w-8 md:h-8 text-cyan-500" />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-grow">
                        {/* Header */}
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                          <div>
                            <h3 className="text-xl md:text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                              {exp.role}
                            </h3>
                            <p className="text-base md:text-lg font-medium text-muted-foreground flex items-center gap-2 mt-1">
                              <Briefcase className="w-4 h-4" />
                              {exp.company}
                            </p>
                          </div>

                          {/* Badge for current position */}
                          {exp.endDate === "Present" && (
                            <span className="inline-flex items-center px-3 py-1 text-xs font-semibold bg-cyan-500/10 text-cyan-500 rounded-full border border-cyan-500/20 w-fit">
                              <span className="w-2 h-2 rounded-full bg-cyan-500 mr-2 animate-pulse" />
                              Current
                            </span>
                          )}
                        </div>

                        {/* Meta info */}
                        <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1.5">
                            <Calendar className="w-4 h-4 text-cyan-500/70" />
                            {formatDateRange(exp.startDate, exp.endDate)}
                          </span>
                          <span className="hidden sm:inline text-border">
                            •
                          </span>
                          <span className="px-2 py-0.5 bg-muted/50 rounded-md text-xs font-medium">
                            {calculateDuration(exp.startDate, exp.endDate)}
                          </span>
                          {exp.location && (
                            <>
                              <span className="hidden sm:inline text-border">
                                •
                              </span>
                              <span className="flex items-center gap-1.5">
                                <MapPin className="w-4 h-4 text-cyan-500/70" />
                                {exp.location}
                              </span>
                            </>
                          )}
                        </div>

                        {/* Description */}
                        {exp.description && (
                          <p className="text-muted-foreground leading-relaxed">
                            {exp.description}
                          </p>
                        )}

                        {/* Skills/Technologies used */}
                        {exp.technologies && exp.technologies.length > 0 && (
                          <div className="flex flex-wrap gap-2 mt-4">
                            {exp.technologies.map((tech, techIndex) => (
                              <span
                                key={techIndex}
                                className="px-3 py-1 text-xs font-medium bg-muted/50 text-muted-foreground rounded-full hover:bg-primary/10 hover:text-primary transition-colors"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom decoration */}
        <motion.div
          className="mt-12 md:mt-16 flex justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="flex items-center gap-3 px-6 py-3 rounded-full bg-muted/30 border border-border/50">
            <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
            <span className="text-sm text-muted-foreground">
              Open to new opportunities
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
