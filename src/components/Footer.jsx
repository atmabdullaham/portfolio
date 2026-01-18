import { Facebook, Github, Heart, Linkedin, Twitter } from "lucide-react";

/**
 * Footer Component
 *
 * Displays footer information at the bottom of the page.
 * Features:
 * - Copyright information
 * - Optional social media links
 * - Cyan/Teal theme styling
 * - Responsive layout
 *
 * Requirements: 11.1
 */
const Footer = ({ socialLinks = [] }) => {
  const currentYear = new Date().getFullYear();

  /**
   * Get the appropriate icon component for each social platform
   */
  const getIconComponent = (platform) => {
    const iconMap = {
      github: Github,
      linkedin: Linkedin,
      twitter: Twitter,
      facebook: Facebook,
    };

    const IconComponent = iconMap[platform.toLowerCase()];
    return IconComponent || null;
  };

  return (
    <footer className="relative bg-gradient-to-t from-background to-background/80 border-t border-border/50">
      {/* Subtle top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-6 md:py-8">
          <div className="flex flex-col items-center justify-center space-y-4 md:flex-row md:justify-between md:space-y-0">
            {/* Copyright Information */}
            <div className="text-center md:text-left">
              <p className="text-xs sm:text-sm text-muted-foreground inline-flex items-center gap-1">
                © {currentYear}{" "}
                <span className="text-cyan-400 font-mono font-bold">&lt;</span>
                <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent font-semibold">
                  ATM
                </span>
                <span className="text-teal-400 font-mono font-bold">/&gt;</span>
                <span className="ml-1">All rights reserved.</span>
              </p>
            </div>

            {/* Social Links */}
            {socialLinks && socialLinks.length > 0 && (
              <div className="flex items-center space-x-3 md:space-x-4">
                <span className="text-xs sm:text-sm text-muted-foreground hidden md:inline">
                  Follow me:
                </span>
                <div className="flex space-x-2 md:space-x-3">
                  {socialLinks.map((link) => {
                    const IconComponent = getIconComponent(link.platform);

                    if (!IconComponent) return null;

                    return (
                      <a
                        key={link.platform}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-200"
                        aria-label={`Visit ${link.platform} profile`}
                      >
                        <IconComponent className="h-4 w-4 md:h-5 md:w-5" />
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Built with section */}
          <div className="mt-4 md:mt-6 text-center">
            <p className="text-xs text-muted-foreground inline-flex items-center gap-1.5">
              Built with{" "}
              <Heart className="h-3 w-3 text-cyan-400 fill-cyan-400" />
              using React, Tailwind CSS & Motion
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
