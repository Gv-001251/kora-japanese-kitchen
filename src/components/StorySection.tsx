"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function StorySection({
  onOpenStory,
}: {
  onOpenStory: () => void;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="story"
      className="relative w-full overflow-hidden bg-[#E9DFD5]/75 py-20 lg:py-28 border-t border-[#C98D91]/20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-96 w-96 rounded-full bg-[#E9B9B8]/40 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Editorial Narrative */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#B52C27]">
              Our Story · 物語
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.06] text-[#24211F]">
              MORE THAN JUST A{" "}
              <span className="font-serif italic font-semibold text-[#B52C27]">
                MEAL.
              </span>
            </h2>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#24211F]/80">
              At KŌRA, every plate tells a story. Inspired by Japanese culinary
              traditions and shaped by contemporary creativity, we bring
              thoughtful flavours and beautiful dining experiences to every
              table.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-4 border-y border-[#24211F]/12 py-5">
              <div>
                <p className="font-serif italic text-2xl font-semibold text-[#B52C27]">
                  Shokunin
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#24211F]/70">
                  Dedicated mastery across sushi counter, robata hearth, and
                  broth kettle.
                </p>
              </div>
              <div>
                <p className="font-serif italic text-2xl font-semibold text-[#B52C27]">
                  Kisetsu
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#24211F]/70">
                  Menus evolving alongside seasonal catches and spring sakura
                  botanicals.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenStory}
              className="group mt-8 inline-flex items-center gap-3 rounded-full bg-[#24211F] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F8F5EF] transition-all duration-300 hover:bg-[#B52C27]"
            >
              <span>Discover Our Story</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </motion.div>

          {/* Right Three-Photo Editorial Collage */}
          <div className="grid grid-cols-12 gap-4 lg:col-span-7">
            <motion.figure
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7 }}
              className="col-span-12 sm:col-span-7 overflow-hidden rounded-3xl border border-white/60 bg-white p-2 shadow-lg"
            >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl">
                <img
                  src="/images/story-chef.jpg"
                  alt="Japanese sushi master preparing fresh nigiri at the traditional wooden counter"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <figcaption className="px-3 py-2 text-xs font-medium text-[#24211F]/70">
                Counter precision — handcrafted nigiri shaped to order
              </figcaption>
            </motion.figure>

            <motion.figure
              initial={shouldReduceMotion ? false : { opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.75, delay: 0.1 }}
              className="col-span-6 sm:col-span-5 overflow-hidden rounded-3xl border border-white/60 bg-white p-2 shadow-lg sm:mt-10"
            >
              <div className="aspect-[3/4] w-full overflow-hidden rounded-2xl">
                <img
                  src="/images/story-closeup.jpg"
                  alt="Close-up of delicate sushi topped with ikura, gold leaf, and edible blossoms"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <figcaption className="px-2 py-2 text-xs font-medium text-[#24211F]/70">
                Artisanal finishing touches
              </figcaption>
            </motion.figure>

            <motion.figure
              initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.75, delay: 0.18 }}
              className="col-span-6 sm:col-span-12 overflow-hidden rounded-3xl border border-white/60 bg-white p-2 shadow-lg"
            >
              <div className="aspect-[4/3] sm:aspect-[21/9] w-full overflow-hidden rounded-2xl">
                <img
                  src="/images/story-interior.jpg"
                  alt="Warm Japanese izakaya dining facade illuminated by traditional glowing paper lanterns at dusk"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <figcaption className="px-3 py-2 text-xs font-medium text-[#24211F]/70">
                Lantern-lit warmth — welcoming evening sanctuary
              </figcaption>
            </motion.figure>
          </div>
        </div>
      </div>
    </section>
  );
}
