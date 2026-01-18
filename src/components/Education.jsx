import { GraduationCap } from "lucide-react";
import { motion } from "motion/react";
import { Card, CardContent } from "./ui/card";

/**
 * Education Component
 *
 * Displays educational background with conditional rendering and animations.
 * Features:
 * - Conditionally renders only if education data exists
 * - Displays education entries using shadcn/ui Card components
 * - Shows institution name, degree, and completion year for each entry
 * - Motion animations for professional appearance
 * - Responsive layout that adapts to all screen sizes
 *
 * Requirements: 6.1, 6.2
 */
const Education = ({ education }) => {
  // Conditional rendering: only render if education data exists and is non-empty
  if (!education || education.length === 0) {
    return null;
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  return (
    <section
      id="education"
      className="relative py-16 sm:py-20 md:py-24 px-4 overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 right-0 w-48 h-48 sm:w-72 sm:h-72 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-48 h-48 sm:w-64 sm:h-64 bg-teal-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium bg-primary/10 text-primary rounded-full">
            Education
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Academic{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
              Background
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            My educational journey and qualifications
          </p>
        </motion.div>

        {/* Education Entries Grid */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {education.map((edu, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="group h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                {/* Gradient accent */}
                <div className="h-1 bg-gradient-to-r from-cyan-500 to-teal-500" />

                <CardContent className="p-5 sm:p-6 md:p-8">
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center shadow-lg">
                      <GraduationCap className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-foreground mb-1 leading-tight group-hover:text-primary transition-colors">
                        {edu.degree}
                      </h3>
                      <p className="text-base sm:text-lg text-muted-foreground font-medium mb-3">
                        {edu.institution}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-sm text-muted-foreground">
                        <span className="px-3 py-1 bg-muted/50 rounded-full font-semibold">
                          {edu.endYear}
                        </span>
                        {edu.field && (
                          <span className="px-3 py-1 bg-cyan-500/10 text-cyan-400 rounded-full">
                            {edu.field}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
