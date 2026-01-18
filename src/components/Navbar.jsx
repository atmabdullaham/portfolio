import { Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";

/**
 * Navbar Component
 *
 * Provides navigation to all sections of the portfolio.
 * Features:
 * - Desktop: Horizontal navigation bar
 * - Mobile: Hamburger menu with slide-out drawer
 * - Smooth scroll functionality for anchor links
 * - Scroll-based background transition
 * - Cyan/Teal theme styling
 *
 * Requirements: 1.1, 1.2, 1.3, 1.4, 1.5
 */
const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Track scroll position for navbar styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Navigation links to all major sections
  const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Education", href: "#education" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  /**
   * Smooth scroll to section
   */
  const scrollToSection = (e, href) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const element = document.getElementById(targetId);

    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-background/90 backdrop-blur-lg border-b border-border shadow-lg shadow-black/5"
          : "bg-transparent"
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo/Brand */}
          <div className="flex-shrink-0">
            <a
              href="#hero"
              onClick={(e) => scrollToSection(e, "#hero")}
              className="group flex items-center gap-1 focus:outline-none focus:ring-2 focus:ring-primary/50 rounded-md px-2 py-1"
              aria-label="Go to top of page"
            >
              {/* Code bracket logo */}
              <span className="text-cyan-400 font-mono text-lg sm:text-xl font-bold group-hover:text-cyan-300 transition-colors">
                &lt;
              </span>
              <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent group-hover:from-cyan-300 group-hover:to-teal-300 transition-all duration-300">
                ATM Abdullah
              </span>
              <span className="text-teal-400 font-mono text-lg sm:text-xl font-bold group-hover:text-teal-300 transition-colors">
                /&gt;
              </span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <ul className="flex items-center space-x-1" role="menubar">
              {navLinks.map((link) => (
                <li key={link.name} role="none">
                  <a
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className="px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/50"
                    role="menuitem"
                    aria-label={`Navigate to ${link.name} section`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Open navigation menu"
                  aria-expanded={isMobileMenuOpen}
                  aria-controls="mobile-navigation"
                  className="text-foreground hover:text-primary hover:bg-primary/10 focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <Menu className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[280px] sm:w-[320px] bg-background/95 backdrop-blur-xl border-l border-border"
                id="mobile-navigation"
                aria-label="Mobile navigation menu"
              >
                <SheetHeader>
                  <SheetTitle className="flex items-center gap-1">
                    <span className="text-cyan-400 font-mono text-lg font-bold">
                      &lt;
                    </span>
                    <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent font-bold">
                      ATM
                    </span>
                    <span className="text-teal-400 font-mono text-lg font-bold">
                      /&gt;
                    </span>
                  </SheetTitle>
                </SheetHeader>
                <nav
                  className="mt-8"
                  role="navigation"
                  aria-label="Mobile navigation"
                >
                  <ul className="flex flex-col space-y-2" role="menu">
                    {navLinks.map((link) => (
                      <li key={link.name} role="none">
                        <a
                          href={link.href}
                          onClick={(e) => scrollToSection(e, link.href)}
                          className="px-4 py-3 rounded-xl text-base font-medium text-foreground hover:text-primary hover:bg-primary/10 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/50 block"
                          role="menuitem"
                          aria-label={`Navigate to ${link.name} section`}
                        >
                          {link.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
