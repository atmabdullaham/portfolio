import {
  ArrowDownRight,
  ArrowUpRight,
  Download,
  Facebook,
  Github,
  Linkedin,
  MapPin,
  Twitter,
} from "lucide-react";
import { motion as Motion } from "motion/react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";

/**
 * Hero Component — Personal Branding & Minimalist Editorial Masthead
 */
const Hero = ({
  name,
  designation,
  tagline,
  location = "Dhaka, Bangladesh",
  availability = "Open to select opportunities",
  photo,
  resumeUrl,
  socialLinks = [],
}) => {
  const getSocialIcon = (platform) => {
    const icons = {
      github: Github,
      linkedin: Linkedin,
      twitter: Twitter,
      facebook: Facebook,
    };
    return icons[platform.toLowerCase()] || null;
  };

  const getInitials = (fullName) => {
    if (!fullName) return "U";
    const names = fullName.trim().split(/\s+/);
    if (names.length >= 2) {
      return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
    }
    return fullName[0].toUpperCase();
  };

  const isExternalResume = resumeUrl && /^https?:\/\//i.test(resumeUrl);

  return (
    <section
      id="hero"
      className="relative pt-10 pb-20 sm:pt-16 sm:pb-28 px-4 border-b border-border/70 overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <div className="container mx-auto max-w-6xl">
        {/* Editorial Masthead Meta Bar */}
        <Motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 sm:mb-14 border-b border-border/70 text-xs font-mono uppercase tracking-[0.16em] text-muted-foreground"
        >
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-primary inline-block" />
            <span>{availability}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
            <span>{location}</span>
          </div>
        </Motion.div>

        {/* Main 12-Column Editorial Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Left: Oversized Minimalist Editorial Typography */}
          <Motion.div
            className="lg:col-span-8 space-y-6 sm:space-y-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="font-mono text-xs sm:text-sm uppercase tracking-[0.2em] text-primary">
              {designation}
            </h2>

            <h1
              id="hero-heading"
              className="font-serif text-5xl sm:text-6xl md:text-7xl xl:text-[5.25rem] leading-[0.95] tracking-tight text-foreground font-normal"
            >
              {name}
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-2xl leading-relaxed font-normal">
              {tagline ||
                "Crafting calm, human-centered digital products where clean architecture meets editorial visual clarity."}
            </p>

            {/* Minimalist Actions & Social Row */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-5 pt-2">
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  size="lg"
                  asChild
                  className="rounded-full px-7 h-12 bg-foreground text-background hover:bg-primary hover:text-primary-foreground transition-colors font-medium"
                >
                  <a
                    href={resumeUrl || "#"}
                    {...(isExternalResume
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : { download: true })}
                    aria-label="Download resume"
                  >
                    <Download className="mr-2 h-4 w-4" aria-hidden="true" />
                    Resume
                    <ArrowUpRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="rounded-full px-7 h-12 border-border hover:border-foreground/50 hover:bg-accent/50 transition-colors"
                >
                  <a href="#projects">
                    Selected Work
                    <ArrowDownRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
              </div>

              {socialLinks.length > 0 && (
                <div
                  role="group"
                  aria-label="Social media links"
                  className="flex items-center gap-2 sm:pl-4 sm:border-l sm:border-border/70"
                >
                  {socialLinks.map((link) => {
                    const IconComponent = getSocialIcon(link.platform);
                    if (!IconComponent) return null;

                    return (
                      <a
                        key={link.platform}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${name}'s ${link.platform} profile (opens in new tab)`}
                        className="h-10 w-10 rounded-full border border-border/80 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary transition-colors"
                      >
                        <IconComponent className="h-4 w-4" aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          </Motion.div>

          {/* Right: Editorial Portrait Frame */}
          <Motion.div
            className="lg:col-span-4 flex flex-col items-start lg:items-end"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <figure className="w-full max-w-[300px] sm:max-w-[320px] rounded-2xl border border-border/80 bg-card p-3">
              <div className="overflow-hidden rounded-xl aspect-[4/5] bg-muted">
                <Avatar className="w-full h-full rounded-none">
                  <AvatarImage
                    src={photo}
                    alt={`Portrait of ${name}`}
                    className="object-cover object-top w-full h-full grayscale-[15%] hover:grayscale-0 transition-all duration-500"
                  />
                  <AvatarFallback className="rounded-none text-5xl font-serif bg-muted text-foreground">
                    {getInitials(name)}
                  </AvatarFallback>
                </Avatar>
              </div>
              <figcaption className="flex items-center justify-between pt-3 px-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                <span>Portrait · 01</span>
                <span className="text-foreground/80">Builder &amp; Explorer</span>
              </figcaption>
            </figure>
          </Motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
