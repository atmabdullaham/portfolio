import { GraduationCap } from "lucide-react";
import { motion as Motion } from "motion/react";

/**
 * Education Component — Editorial Academic Record
 */
const Education = ({ education }) => {
  if (!education || education.length === 0) {
    return null;
  }

  return (
    <section
      id="education"
      className="py-20 sm:py-24 px-4 border-b border-border/70"
      aria-labelledby="education-heading"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="editorial-kicker text-primary block mb-3">
              Academic Foundation
            </span>
            <h2
              id="education-heading"
              className="font-serif text-4xl sm:text-5xl leading-tight text-foreground font-normal"
            >
              Education &amp; <span className="italic text-primary">Training</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md text-base">
            Formal coursework and intensive engineering foundations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {education.map((edu, index) => (
            <Motion.article
              key={`${edu.institution}-${edu.endYear}-${index}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="rounded-2xl border border-border/80 bg-card/70 p-6 sm:p-8 flex items-start gap-4"
            >
              <div className="h-11 w-11 rounded-xl border border-border bg-background flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-5 h-5 text-primary" aria-hidden="true" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="font-mono text-xs uppercase tracking-[0.12em] text-primary mb-1.5">
                  {edu.startYear ? `${edu.startYear} — ${edu.endYear}` : edu.endYear}
                </div>
                <h3 className="font-serif text-2xl text-foreground font-normal leading-snug mb-1">
                  {edu.degree}
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground mb-3">
                  {edu.institution}
                </p>
                {edu.field && (
                  <span className="inline-block px-3 py-1 rounded-full font-mono text-[11px] bg-background border border-border/80 text-muted-foreground">
                    {edu.field}
                  </span>
                )}
              </div>
            </Motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
