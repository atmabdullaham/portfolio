import {
  Briefcase,
  Heart,
  Rocket,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { Card, CardContent } from "./ui/card";

/**
 * About Component
 *
 * Displays information about the developer's background and personality.
 * Features:
 * - Three subsections: journey, work preferences, and hobbies
 * - Modern card-based layout with icons
 * - Motion animations for engagement
 * - Professional and eye-catching design
 *
 * Requirements: 4.1, 4.2, 4.3, 4.4, 4.5
 */
const About = ({ journey, workPreferences, hobbies }) => {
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
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  // About sections configuration with cyan/teal theme
  const aboutSections = [
    {
      id: "journey",
      title: "My Journey",
      subtitle: "How it all started",
      content: journey,
      icon: Rocket,
      gradient: "from-cyan-500 to-teal-500",
      bgGradient: "from-cyan-500/10 to-teal-500/10",
    },
    {
      id: "work",
      title: "What I Do",
      subtitle: "Passion meets purpose",
      content: workPreferences,
      icon: Target,
      gradient: "from-teal-500 to-emerald-500",
      bgGradient: "from-teal-500/10 to-emerald-500/10",
    },
    {
      id: "hobbies",
      title: "Beyond Code",
      subtitle: "Life outside the screen",
      content: hobbies,
      icon: Heart,
      gradient: "from-cyan-400 to-blue-500",
      bgGradient: "from-cyan-400/10 to-blue-500/10",
    },
  ];

  // Stats/highlights
  const highlights = [
    { icon: Briefcase, label: "Years Experience", value: "2+" },
    { icon: Users, label: "Happy Clients", value: "5+" },
    { icon: Sparkles, label: "Projects Done", value: "10+" },
  ];

  return (
    <section
      id="about"
      className="relative py-16 sm:py-20 md:py-24 px-4 overflow-hidden"
      aria-labelledby="about-heading"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-48 h-48 sm:w-72 sm:h-72 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-teal-500/5 rounded-full blur-3xl" />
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
            About Me
          </span>
          <h2
            id="about-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4"
          >
            Crafting Digital{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
              Experiences
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            Passionate developer dedicated to building exceptional web
            experiences
          </p>
        </motion.div>

        {/* Highlights Stats */}
        <motion.div
          className="grid grid-cols-3 gap-4 md:gap-8 mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {highlights.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div
                key={index}
                className="text-center p-4 md:p-6 rounded-2xl bg-card/50 border border-border/50 backdrop-blur-sm"
              >
                <IconComponent className="w-6 h-6 md:w-8 md:h-8 text-primary mx-auto mb-2" />
                <div className="text-2xl md:text-4xl font-bold text-foreground mb-1">
                  {item.value}
                </div>
                <div className="text-xs md:text-sm text-muted-foreground">
                  {item.label}
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* About Content Cards */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {aboutSections.map((section) => {
            const IconComponent = section.icon;

            return (
              <motion.div key={section.id} variants={cardVariants}>
                <Card className="group relative h-full overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
                  {/* Card gradient background on hover */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${section.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                  />

                  <CardContent className="relative p-6 md:p-8 h-full flex flex-col">
                    {/* Icon */}
                    <div
                      className={`inline-flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br ${section.gradient} shadow-lg mb-5`}
                    >
                      <IconComponent className="w-7 h-7 md:w-8 md:h-8 text-white" />
                    </div>

                    {/* Title & Subtitle */}
                    <div className="mb-4">
                      <h3 className="text-xl md:text-2xl font-bold text-foreground mb-1">
                        {section.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {section.subtitle}
                      </p>
                    </div>

                    {/* Content */}
                    <p className="text-muted-foreground leading-relaxed flex-grow">
                      {section.content}
                    </p>

                    {/* Decorative line */}
                    <div
                      className={`mt-6 h-1 w-16 rounded-full bg-gradient-to-r ${section.gradient} opacity-60 group-hover:w-full group-hover:opacity-100 transition-all duration-500`}
                    />
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-12 md:mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Card className="inline-block border-0 bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 shadow-lg">
            <CardContent className="p-6 md:p-8 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-primary" />
                </div>
              </div>
              <div>
                <h4 className="text-lg md:text-xl font-semibold text-foreground mb-1">
                  Let's create something amazing together
                </h4>
                <p className="text-muted-foreground text-sm md:text-base">
                  I'm always excited to take on new challenges and collaborate
                  on innovative projects.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
