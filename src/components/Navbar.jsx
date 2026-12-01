import { Menu, Moon, Sun } from "lucide-react";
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
 * Navbar Component — Minimalist Editorial Navigation
 *
 * Features:
 * - Clean hairline editorial top bar with restrained typography
 * - Desktop: Horizontal anchor links + subtle Light/Dark editorial switch
 * - Mobile: Hamburger trigger opening minimal drawer
 */
const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    if (typeof document === "undefined") return true;
    return document.documentElement.classList.contains("dark");
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const nextIsDark = !isDark;
    root.classList.toggle("dark", nextIsDark);
    setIsDark(nextIsDark);
  };

  const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Journey", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Life", href: "#life" },
    { name: "Contact", href: "#contact" },
  ];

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
          ? "bg-background/85 backdrop-blur-md border-b border-border/80"
          : "bg-transparent border-b border-transparent"
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Personal Brand Wordmark */}
          <a
            href="#hero"
            onClick={(e) => scrollToSection(e, "#hero")}
            className="group inline-flex items-baseline gap-2.5 focus:outline-none focus:ring-2 focus:ring-ring rounded-sm py-1"
            aria-label="ATM Abdullah — Go to top"
          >
            <span className="font-serif text-2xl tracking-tight text-foreground group-hover:text-primary transition-colors">
              ATM Abdullah
            </span>
            <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              / Ed. 26
            </span>
          </a>

          {/* Minimalist Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6 lg:gap-7">
            <div className="flex items-center gap-5 lg:gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="text-xs font-mono uppercase tracking-[0.14em] text-muted-foreground hover:text-foreground transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-primary hover:after:w-full after:transition-all after:duration-300"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="h-4 w-px bg-border" aria-hidden="true" />

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light editorial theme" : "Switch to dark editorial theme"}
              className="p-2 rounded-full border border-border/80 text-muted-foreground hover:text-foreground hover:border-foreground/40 transition-colors"
            >
              {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light editorial theme" : "Switch to dark editorial theme"}
              className="p-2 rounded-full border border-border/80 text-muted-foreground hover:text-foreground transition-colors"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Open navigation menu"
                  className="text-foreground hover:bg-accent"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[280px] sm:w-[320px] bg-background border-l border-border"
              >
                <SheetHeader className="border-b border-border pb-4">
                  <SheetTitle className="text-left font-serif text-2xl font-normal text-foreground">
                    Index
                  </SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col mt-6 divide-y divide-border/60" aria-label="Mobile navigation">
                  {navLinks.map((link, idx) => (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={(e) => scrollToSection(e, link.href)}
                      className="flex items-center justify-between py-3.5 text-sm font-mono uppercase tracking-[0.14em] text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <span>{link.name}</span>
                      <span className="text-xs text-primary/80">
                        0{idx + 1}
                      </span>
                    </a>
                  ))}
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
