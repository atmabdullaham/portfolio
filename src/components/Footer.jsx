import { Facebook, Github, Linkedin, Twitter } from "lucide-react";

/**
 * Footer Component — Minimal Editorial Colophon
 */
const Footer = ({ socialLinks = [] }) => {
  const currentYear = new Date().getFullYear();

  const getIconComponent = (platform) => {
    const iconMap = {
      github: Github,
      linkedin: Linkedin,
      twitter: Twitter,
      facebook: Facebook,
    };

    return iconMap[platform.toLowerCase()] || null;
  };

  return (
    <footer className="border-t border-border/80 bg-background">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left space-y-1">
            <div className="font-serif text-xl text-foreground">
              A.T.M. Abdullah Al Mamun
            </div>
            <p className="font-mono text-xs text-muted-foreground">
              © {currentYear} · Modern Editorial Personal Portfolio · Built with
              React, Tailwind &amp; Motion
            </p>
          </div>

          {socialLinks && socialLinks.length > 0 && (
            <div className="flex items-center gap-2">
              {socialLinks.map((link) => {
                const IconComponent = getIconComponent(link.platform);
                if (!IconComponent) return null;

                return (
                  <a
                    key={link.platform}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-9 w-9 rounded-full border border-border/80 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                    aria-label={`Visit ${link.platform} profile`}
                  >
                    <IconComponent className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
