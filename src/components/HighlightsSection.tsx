"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { SumieBotanicalBackdrop } from "./DecorativeMotifs";

export function HighlightsSection() {
  const shouldReduceMotion = useReducedMotion();

  const cardVariants = {
    hidden: shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        delay: i * 0.1,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    }),
  };

  return (
    <section
      id="highlights"
      className="relative w-full overflow-hidden bg-[#F8F5EF] py-20 lg:py-28"
    >
      <SumieBotanicalBackdrop />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Intro */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65 }}
          className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#B52C27]">
              Culinary Philosophy
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#24211F]">
              WHERE EVERY DISH CARRIES A SOUL.
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#24211F]/75">
            Rooted in Japanese respect for season, knife precision, and natural
            ingredients—thoughtfully composed for today&apos;s table.
          </p>
        </motion.div>

        {/* Asymmetric Editorial Bento Grid: Large Deep Red Card + Smaller Photo & Info Cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Large Red Feature Card */}
          <motion.article
            custom={0}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={cardVariants}
            className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#B52C27] p-8 sm:p-11 text-[#F8F5EF] shadow-[0_24px_60px_rgba(181,44,39,0.22)] lg:col-span-5"
          >
            <img
              src="/images/sakura-bg.jpg"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15 mix-blend-luminosity"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-14 -top-14 h-56 w-56 rounded-full bg-[#E9B9B8]/20 blur-2xl"
            />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F8F5EF]/25 bg-[#F8F5EF]/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em]">
                <Sparkles className="h-3 w-3 text-[#E9B9B8]" />
                <span>KŌRA Standard</span>
              </div>
              <p className="mt-8 font-serif italic text-2xl sm:text-3xl text-[#E9B9B8]">
                手仕事の心
              </p>
              <h3 className="mt-2 font-display text-3xl sm:text-4xl font-bold leading-[1.12]">
                Freshly Prepared — Every Dish.
              </h3>
            </div>

            <div className="relative z-10 mt-10 border-t border-[#F8F5EF]/20 pt-6">
              <p className="text-sm sm:text-base leading-relaxed text-[#F8F5EF]/88">
                Nothing waits behind glass. Every nigiri is pressed warm to
                body temperature, every tempura prawn drops into bubbling oil
                the moment your order arrives.
              </p>
              <a
                href="#menu"
                className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#E9B9B8] transition hover:text-white"
              >
                <span>Taste the craft</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </motion.article>

          {/* Right 7-column asymmetric mosaic */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            <motion.article
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={cardVariants}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E9DFD5] bg-white p-6 shadow-sm"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#E9DFD5]">
                <img
                  src="/images/stats-sashimi.jpg"
                  alt="Vibrant rows of fresh tuna, salmon, and whitefish sashimi"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="mt-5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C98D91]">
                  02 · Provenance
                </span>
                <h3 className="mt-1.5 font-display text-2xl font-bold leading-snug text-[#24211F]">
                  Premium Ingredients — Carefully Selected.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#24211F]/72">
                  Peak-season sashimi cuts, first-harvest Uji matcha, and aged
                  Kyoto akazu vinegar sourced with uncompromising standards.
                </p>
              </div>
            </motion.article>

            <motion.article
              custom={2}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={cardVariants}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#E9B9B8]/40 border border-[#C98D91]/30 p-6"
            >
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B52C27]">
                  03 · Heritage & Modernity
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold leading-snug text-[#24211F]">
                  Signature Creations — Inspired by Japan.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#24211F]/78">
                  Classical Edo sushi proportions reimagined through bright
                  citrus, toasted sesame, and delicate binchotan sear.
                </p>
              </div>
              <div className="relative mt-5 aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#E9DFD5]">
                <img
                  src="/images/stats-craft.jpg"
                  alt="Artisanal sushi rolls and nigiri topped with tobiko"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </motion.article>

            <motion.article
              custom={3}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={cardVariants}
              className="sm:col-span-2 flex flex-col justify-between gap-6 rounded-3xl border border-[#E9DFD5] bg-[#E9DFD5]/65 p-7 sm:flex-row sm:items-center"
            >
              <div className="max-w-lg">
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B52C27]">
                  04 · Daily Ritual
                </span>
                <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#24211F]">
                  Crafted With Care — Every Single Day.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#24211F]/75">
                  Eighteen-hour simmering dashi, hand-pleated gyoza, and warm
                  hospitality that honours every guest at our table.
                </p>
              </div>
              <div className="shrink-0 rounded-2xl bg-white/90 px-6 py-4 text-center border border-[#C98D91]/30">
                <p className="font-serif italic text-3xl font-semibold text-[#B52C27]">
                  Omotenashi
                </p>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#24211F]/65">
                  Heartfelt Hospitality
                </p>
              </div>
            </motion.article>
          </div>
        </div>
      </div>
    </section>
  );
}
