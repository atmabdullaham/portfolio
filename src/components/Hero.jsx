import {
  ArrowDown,
  Download,
  Facebook,
  Github,
  Linkedin,
  Twitter,
} from "lucide-react";
import { motion } from "motion/react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";

/**
 * Hero Component
 *
 * The introductory section displaying professional information.
 * Features:
 * - Professional photo with circular styling using shadcn/ui Avatar
 * - Prominent designation typography
 * - Resume download button
 * - Social media links as icon buttons
 * - Smooth animations using motion
 * - Responsive layout (grid for desktop, column for mobile)
 *
 * Requirements: 2.1, 2.2, 2.3, 2.4, 3.1, 3.2, 3.4
 */
const Hero = ({ name, designation, photo, resumeUrl, socialLinks }) => {
  /**
   * Get the appropriate icon component for each social platform
   */
  const getSocialIcon = (platform) => {
    const icons = {
      github: Github,
      linkedin: Linkedin,
      twitter: Twitter,
      facebook: Facebook,
    };
    return icons[platform.toLowerCase()] || null;
  };

  /**
   * Get initials from name for avatar fallback
   */
  const getInitials = (fullName) => {
    if (!fullName) return "U";
    const names = fullName.split(" ");
    if (names.length >= 2) {
      return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
    }
    return fullName[0].toUpperCase();
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  const photoVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  const socialVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        delay: 0.8 + i * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    }),
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen py-4 md:py-6 flex items-center justify-center px-4 overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* Background gradient effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 sm:w-96 sm:h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 sm:w-96 sm:h-96 bg-teal-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto max-w-6xl">
        {/* Responsive Grid Layout: column on mobile, grid on desktop */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Left Column: Photo and Social Links */}
          <motion.div
            className="flex flex-col items-center lg:items-center space-y-6 md:space-y-8 order-1 lg:order-1"
            variants={itemVariants}
          >
            {/* Professional Photo with glow effect */}
            <motion.div className="relative" variants={photoVariants}>
              {/* Glow ring */}
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/30 via-teal-500/20 to-cyan-500/30 rounded-full blur-md" />

              <Avatar className="relative w-40 h-40 sm:w-52 sm:h-52 md:w-60 md:h-60 lg:w-68 lg:h-68 xl:w-72 xl:h-72 border-2 border-cyan-500/30 ring-2 ring-cyan-500/20 ring-offset-4 ring-offset-background">
                <AvatarImage
                  src={photo}
                  alt={`Professional headshot of ${name}`}
                  className="object-cover"
                />
                <AvatarFallback className="text-4xl sm:text-5xl md:text-6xl bg-muted">
                  {getInitials(name)}
                </AvatarFallback>
              </Avatar>
            </motion.div>

            {/* Social Media Links */}
            <nav role="navigation" aria-label="Social media links">
              <ul className="flex gap-3 md:gap-4" role="list">
                {socialLinks.map((link, index) => {
                  const IconComponent = getSocialIcon(link.platform);
                  if (!IconComponent) return null;

                  return (
                    <motion.li
                      key={link.platform}
                      custom={index}
                      variants={socialVariants}
                      initial="hidden"
                      animate="visible"
                    >
                      <Button
                        variant="outline"
                        size="icon"
                        asChild
                        className="h-10 w-10 sm:h-11 sm:w-11 md:h-12 md:w-12 rounded-full border-cyan-500/30 hover:border-cyan-500 hover:bg-cyan-500 hover:text-background transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-background"
                      >
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${name}'s ${link.platform} profile (opens in new tab)`}
                        >
                          <IconComponent
                            className="h-5 w-5"
                            aria-hidden="true"
                          />
                        </a>
                      </Button>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>
          </motion.div>

          {/* Right Column: Name, Designation, and Resume Button */}
          <motion.div
            className="flex flex-col items-center lg:items-start space-y-5 md:space-y-6 text-center lg:text-left order-2 lg:order-2"
            variants={itemVariants}
          >
            {/* Greeting text */}
            <motion.span
              className="inline-block px-4 py-1.5 text-sm font-medium bg-primary/10 text-primary rounded-full"
              variants={itemVariants}
            >
              Welcome to my portfolio
            </motion.span>

            {/* Name */}
            <motion.h1
              id="hero-heading"
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground leading-tight tracking-tight"
              variants={itemVariants}
            >
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
                {name.split(" ")[1]}
              </span>
            </motion.h1>

            {/* Designation - Prominent Typography */}
            <motion.p
              className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium text-muted-foreground leading-relaxed"
              variants={itemVariants}
            >
              {designation}
            </motion.p>

            {/* Brief intro */}
            <motion.p
              className="text-base sm:text-lg text-muted-foreground/80 max-w-md leading-relaxed"
              variants={itemVariants}
            >
              I craft beautiful, user-centric web experiences with modern
              technologies.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 mt-2 w-full sm:w-auto"
              variants={itemVariants}
            >
              {/* Resume Download Button */}
              <Button
                size="lg"
                asChild
                className="text-base px-6 py-6 w-full sm:w-auto rounded-full font-medium bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 shadow-lg shadow-cyan-500/25 hover:shadow-xl hover:shadow-cyan-500/30 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-background"
              >
                <a
                  href="https://drive.google.com/file/d/13OHO4a57bee0_Oxrij1MOTvwiGHralu-/view"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Download resume (opens in new tab)"
                >
                  <Download className="mr-2 h-5 w-5" aria-hidden="true" />
                  Download Resume
                </a>
              </Button>

              {/* Contact Button */}
              <Button
                asChild
                variant="outline"
                size="lg"
                className="text-base px-6 py-6 w-full sm:w-auto rounded-full font-medium border-cyan-500/30 hover:border-cyan-500 hover:bg-cyan-500/10 transition-all duration-300"
              >
                <a href="#contact">Let's Talk</a>
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-20 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
        >
          <span className="text-xs text-muted-foreground font-medium tracking-wider uppercase">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="w-5 h-5 text-muted-foreground" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
