"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Sparkles } from "lucide-react";
import { MENU_CATEGORIES } from "@/data/koraData";
import { SakuraPetals } from "./DecorativeMotifs";

export function HeroSection({
  onOpenReserve,
  onSelectCategory,
}: {
  onOpenReserve: () => void;
  onSelectCategory: (categoryId: string) => void;
}) {
  const shouldReduceMotion = useReducedMotion();

  const handleCategoryClick = (categoryId: string) => {
    onSelectCategory(categoryId);
    const el = document.getElementById("menu");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#24211F] text-[#F8F5EF]"
    >
      {/* Full-bleed background photography (LCP candidate: fetchPriority="high") */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-sushi.jpg"
          alt="Artisanal sushi platter with salmon nigiri, shrimp tempura maki, and tamago on glazed stoneware"
          fetchPriority="high"
          width={1400}
          height={900}
          className="h-full w-full object-cover object-center scale-[1.02]"
        />
        {/* Cinematic full-screen editorial gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#24211F]/78 via-[#24211F]/58 to-[#24211F]/92" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(233,185,184,0.14)_0%,transparent_65%)]" />
      </div>

      {/* Delicate floating sakura petals across full screen */}
      <SakuraPetals />

      {/* Centered Full-Screen Editorial Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center px-5 pt-28 pb-14 text-center sm:px-8 lg:px-12">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="inline-flex items-center gap-2 rounded-full border border-[#E9B9B8]/40 bg-[#24211F]/45 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E9B9B8] backdrop-blur-md"
        >
          <Sparkles className="h-3 w-3" />
          <span>A Taste of Japan · Made for Every Moment</span>
        </motion.div>

        <motion.h1
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 max-w-5xl font-display text-5xl leading-[1.02] font-bold tracking-tight text-[#F8F5EF] sm:text-7xl lg:text-[84px]"
        >
          THE ART OF{" "}
          <span className="font-serif italic font-semibold text-[#E9B9B8]">
            JAPANESE
          </span>{" "}
          DINING.
        </motion.h1>

        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.22 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-[#F8F5EF]/85 sm:text-xl"
        >
          Discover a world of delicate flavours, fresh ingredients and
          unforgettable dining experiences.
        </motion.p>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.32 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#menu"
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#B52C27] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F5EF] shadow-[0_14px_32px_rgba(181,44,39,0.42)] transition-all duration-300 hover:scale-[1.03] hover:bg-[#96221E]"
          >
            <span>Explore Our Menu</span>
            <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </a>

          <button
            type="button"
            onClick={onOpenReserve}
            className="inline-flex items-center gap-2 rounded-full border border-[#F8F5EF]/35 bg-[#F8F5EF]/10 px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F5EF] backdrop-blur-md transition-all duration-300 hover:border-[#E9B9B8] hover:bg-[#F8F5EF] hover:text-[#24211F]"
          >
            Reserve Your Table
          </button>
        </motion.div>

        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mt-12 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#E9B9B8]/80"
        >
          Seasonal Atlantic Salmon · Crisp Tempura · Aged Akazu Shari
        </motion.p>
      </div>

      {/* Edge-to-Edge Bottom Charcoal Category Ribbon */}
      <div className="relative z-20 w-full overflow-hidden border-t border-[#F8F5EF]/10 bg-[#24211F]/95 py-4 text-[#F8F5EF] backdrop-blur-sm">
        <div className="kora-marquee-track items-center gap-10 px-4">
          {[...MENU_CATEGORIES, ...MENU_CATEGORIES].map((cat, idx) => (
            <button
              key={`${cat.id}-${idx}`}
              type="button"
              onClick={() => handleCategoryClick(cat.id)}
              className="group inline-flex shrink-0 items-center gap-3 px-2 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-[#F8F5EF]/88 transition hover:text-[#E9B9B8]"
            >
              <span className="h-2 w-2 rounded-full bg-[#B52C27] transition-transform group-hover:scale-125" />
              <span>{cat.title}</span>
              <span className="font-serif italic text-[11px] font-normal text-[#E9B9B8]/70">
                {cat.japaneseTitle}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
