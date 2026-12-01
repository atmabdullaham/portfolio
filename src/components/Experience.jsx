import { ArrowUpRight, Briefcase, MapPin } from "lucide-react";
import { motion as Motion } from "motion/react";

/**
 * Experience Component — Editorial Professional Journey Timeline
 *
 * Displays work experience in reverse chronological order along a clean
 * architectural timeline with monospace date rails and editorial typography.
 */
const Experience = ({ experience }) => {
  if (!experience || experience.length === 0) {
    return null;
  }

  const parseYearMonth = (dateStr) => {
    if (!dateStr || dateStr === "Present") return new Date();
    const [year, month = "01"] = dateStr.split("-");
    return new Date(Number(year), Number(month) - 1, 1);
  };

  const sortedExperience = [...experience].sort((a, b) => {
    const endDiff = parseYearMonth(b.endDate) - parseYearMonth(a.endDate);
    if (endDiff !== 0) return endDiff;
    return parseYearMonth(b.startDate) - parseYearMonth(a.startDate);
  });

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
      const idx = parseInt(month, 10) - 1;
      return `${monthNames[idx] || ""} ${year}`.trim();
    };

    return `${formatDate(startDate)} — ${formatDate(endDate)}`;
  };

  const calculateDuration = (startDate, endDate) => {
    const start = parseYearMonth(startDate);
    const end = parseYearMonth(endDate);

    const months = Math.max(
      1,
      (end.getFullYear() - start.getFullYear()) * 12 +
        (end.getMonth() - start.getMonth()) +
        1
    );
    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;

    if (years === 0) return `${remainingMonths} mo`;
    if (remainingMonths === 0) return `${years} yr${years > 1 ? "s" : ""}`;
    return `${years} yr${years > 1 ? "s" : ""} ${remainingMonths} mo`;
  };

  return (
    <section
      id="experience"
      className="py-20 sm:py-28 px-4 border-b border-border/70"
      aria-labelledby="experience-heading"
    >
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-16">
          <div>
            <span className="editorial-kicker text-primary block mb-3">
              02 / Professional Journey
            </span>
            <h2
              id="experience-heading"
              className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.02] tracking-tight text-foreground font-normal"
            >
              Experience{" "}
              <span className="italic text-primary">Timeline</span>
            </h2>
          </div>

          <p className="text-muted-foreground max-w-md text-base leading-relaxed">
            A chronological record of engineering roles, production platforms,
            and collaborative product delivery.
          </p>
        </div>

        {/* Architectural Timeline */}
        <div className="relative">
          {/* Vertical Spine on md+ */}
          <div
            className="hidden md:block absolute left-[13.5rem] top-2 bottom-2 w-px bg-border"
            aria-hidden="true"
          />

          <div className="space-y-10 sm:space-y-12">
            {sortedExperience.map((exp, index) => {
              const isCurrent = exp.endDate === "Present";
              return (
                <Motion.article
                  key={`${exp.company}-${exp.startDate}-${index}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="grid grid-cols-1 md:grid-cols-[12rem_1fr] gap-4 md:gap-12 relative"
                >
                  {/* Left Date Rail */}
                  <div className="md:text-right pt-1 space-y-1.5">
                    <div className="font-mono text-xs uppercase tracking-[0.12em] text-foreground">
                      {formatDateRange(exp.startDate, exp.endDate)}
                    </div>
                    <div className="inline-flex md:justify-end items-center gap-2 font-mono text-[11px] text-muted-foreground">
                      <span>{calculateDuration(exp.startDate, exp.endDate)}</span>
                      {exp.location && (
                        <>
                          <span>·</span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-primary" aria-hidden="true" />
                            {exp.location}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Timeline Node */}
                  <div
                    className="hidden md:flex absolute left-[13.5rem] top-2.5 -translate-x-1/2 items-center justify-center"
                    aria-hidden="true"
                  >
                    <span
                      className={`h-3 w-3 rounded-full border-2 ${
                        isCurrent
                          ? "bg-primary border-background ring-4 ring-primary/20"
                          : "bg-background border-primary"
                      }`}
                    />
                  </div>

                  {/* Right Editorial Content Card */}
                  <div className="rounded-2xl border border-border/80 bg-card/70 hover:bg-card p-6 sm:p-8 transition-colors">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <h3 className="font-serif text-2xl sm:text-3xl text-foreground font-normal leading-tight">
                          {exp.role}
                        </h3>
                        <p className="inline-flex items-center gap-2 text-sm sm:text-base text-primary font-medium mt-1">
                          <Briefcase className="w-4 h-4" aria-hidden="true" />
                          <span>{exp.company}</span>
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        {isCurrent && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[11px] uppercase tracking-[0.12em] bg-primary/15 text-primary border border-primary/30">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                            Current
                          </span>
                        )}
                        <span className="font-mono text-xs text-muted-foreground">
                          0{index + 1}
                        </span>
                      </div>
                    </div>

                    {exp.description && (
                      <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                        {exp.description}
                      </p>
                    )}

                    {exp.technologies && exp.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-border/60">
                        {exp.technologies.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="px-3 py-1 rounded-full font-mono text-[11px] bg-background border border-border/80 text-muted-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </Motion.article>
              );
            })}
          </div>
        </div>

        {/* Bottom Editorial Status */}
        <div className="mt-12 flex justify-start md:pl-[16.5rem]">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground hover:text-primary transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-primary" />
            <span>Open to new collaborations &amp; engineering roles</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Experience;
