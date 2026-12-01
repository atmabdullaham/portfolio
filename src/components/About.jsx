import { motion as Motion } from "motion/react";

/**
 * About Component — Editorial Magazine Spread
 *
 * Presents background, engineering values, and personal interests
 * with editorial hierarchy, pull-quote, and numbered essays.
 */
const About = ({
  journey,
  workPreferences,
  hobbies,
  pullQuote,
  highlights,
}) => {
  const chapters = [
    {
      number: "01",
      title: "My Journey",
      label: "Origins & Growth",
      content: journey,
    },
    {
      number: "02",
      title: "Craft & Approach",
      label: "How I Build",
      content: workPreferences,
    },
    {
      number: "03",
      title: "Beyond the Screen",
      label: "Life & Curiosity",
      content: hobbies,
    },
  ];

  const metrics = highlights || [
    { label: "Years Building", value: "05+" },
    { label: "Shipped Products", value: "10+" },
    { label: "Core Focus", value: "MERN & UI" },
  ];

  return (
    <section
      id="about"
      className="py-20 sm:py-28 px-4 border-b border-border/70"
      aria-labelledby="about-heading"
    >
      <div className="container mx-auto max-w-6xl">
        {/* Section Kicker */}
        <div className="flex items-center justify-between mb-10 sm:mb-14">
          <span className="editorial-kicker text-primary">01 / Profile &amp; Ethos</span>
          <span className="editorial-kicker text-muted-foreground hidden sm:inline">
            Editorial Note
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Sticky Editorial Column */}
          <Motion.div
            className="lg:col-span-5 lg:sticky lg:top-24 self-start space-y-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <h2
              id="about-heading"
              className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.02] tracking-tight text-foreground font-normal"
            >
              About Me —{" "}
              <span className="italic text-primary">
                precision in code, warmth in design.
              </span>
            </h2>

            <blockquote className="border-l-2 border-primary pl-5 py-1 text-base sm:text-lg text-muted-foreground leading-relaxed italic">
              “
              {pullQuote ||
                "Clean code, thoughtful architecture, and quiet attention to detail turn complex workflows into effortless experiences."}
              ”
            </blockquote>

            {/* Minimalist Key Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border/70">
              {metrics.map((item) => (
                <div key={item.label}>
                  <div className="font-serif text-2xl sm:text-3xl text-foreground">
                    {item.value}
                  </div>
                  <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-muted-foreground mt-1">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </Motion.div>

          {/* Right Narrative Column */}
          <div className="lg:col-span-7 divide-y divide-border/70">
            {chapters.map((chapter, index) => (
              <Motion.article
                key={chapter.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className={`${index === 0 ? "pb-8 sm:pb-10" : "py-8 sm:py-10"} ${
                  index === chapters.length - 1 ? "pb-0" : ""
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-3">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-primary">
                      {chapter.number}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl text-foreground font-normal">
                      {chapter.title}
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                    {chapter.label}
                  </span>
                </div>

                <p className="text-base sm:text-[17px] text-muted-foreground leading-[1.8]">
                  {chapter.content}
                </p>
              </Motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
