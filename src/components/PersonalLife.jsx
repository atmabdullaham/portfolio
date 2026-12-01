import { Compass, MapPin } from "lucide-react";
import { motion as Motion } from "motion/react";
import { useState } from "react";

/**
 * PersonalLife Component — Visual Storytelling (Travel & Personal Life)
 *
 * Showcases travel notes, photography, and personal life chapters
 * in an editorial visual storytelling mosaic with an interactive spotlight.
 */
const PersonalLife = ({ stories = [] }) => {
  const [activeId, setActiveId] = useState(stories[0]?.id || null);

  if (!stories || stories.length === 0) {
    return null;
  }

  const activeStory =
    stories.find((story) => story.id === activeId) || stories[0];

  return (
    <section
      id="life"
      className="py-20 sm:py-28 px-4 border-b border-border/70"
      aria-labelledby="life-heading"
    >
      <div className="container mx-auto max-w-6xl">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-16">
          <div>
            <span className="editorial-kicker text-primary block mb-3">
              05 / Travel &amp; Personal Life
            </span>
            <h2
              id="life-heading"
              className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.02] tracking-tight text-foreground font-normal"
            >
              Visual{" "}
              <span className="italic text-primary">Storytelling</span>
            </h2>
          </div>

          <p className="text-muted-foreground max-w-md text-base leading-relaxed">
            Dispatches from highland trails, 35mm light studies, weekend
            cooking, and community moments that shape how I design and build.
          </p>
        </div>

        {/* Featured Editorial Story Spread */}
        <Motion.div
          key={activeStory.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 rounded-2xl border border-border/80 bg-card/70 p-4 sm:p-6 lg:p-8 mb-8"
        >
          <div className="lg:col-span-7 overflow-hidden rounded-xl border border-border/60 bg-muted aspect-[16/10]">
            <img
              src={activeStory.image}
              alt={activeStory.title}
              className="w-full h-full object-cover object-center"
            />
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between py-1">
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-primary">
                  <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                  Chapter {activeStory.chapter} · {activeStory.category}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                  {activeStory.date}
                </span>
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl text-foreground font-normal leading-tight mb-3">
                {activeStory.title}
              </h3>

              <p className="text-sm sm:text-base text-foreground/85 italic mb-4">
                “{activeStory.caption}”
              </p>

              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                {activeStory.story}
              </p>
            </div>

            <div className="pt-5 mt-6 border-t border-border/70 flex items-center justify-between font-mono text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                {activeStory.location}
              </span>
              <span>Select a chapter below</span>
            </div>
          </div>
        </Motion.div>

        {/* Visual Storytelling Filmstrip / Mosaic */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          role="list"
          aria-label="Travel and personal life chapters"
        >
          {stories.map((story) => {
            const isSelected = story.id === activeStory.id;

            return (
              <div key={story.id} role="listitem">
                <button
                  type="button"
                  onClick={() => setActiveId(story.id)}
                  aria-pressed={isSelected}
                  className={`group w-full h-full text-left rounded-2xl border overflow-hidden transition-all duration-300 ${
                    isSelected
                      ? "border-primary bg-card ring-1 ring-primary/30"
                      : "border-border/80 bg-card/50 hover:bg-card hover:border-foreground/30"
                  }`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-muted border-b border-border/60">
                    <img
                      src={story.image}
                      alt={story.title}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-background/85 backdrop-blur-sm border border-border/80 font-mono text-[10px] uppercase tracking-[0.14em] text-foreground">
                      {story.chapter}
                    </span>
                  </div>

                  <div className="p-4">
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-primary mb-1">
                      {story.category}
                    </div>
                    <h4 className="font-serif text-xl text-foreground font-normal leading-snug mb-1 group-hover:text-primary transition-colors">
                      {story.title}
                    </h4>
                    <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                      {story.caption}
                    </p>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PersonalLife;
