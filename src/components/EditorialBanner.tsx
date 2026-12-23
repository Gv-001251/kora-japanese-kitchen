"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

export function EditorialBanner() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? ["0%", "0%"] : ["-8%", "8%"]
  );
  const imageScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    shouldReduceMotion ? [1, 1, 1] : [1.08, 1.02, 1.08]
  );

  return (
    <section className="w-full">
      <div
        ref={containerRef}
        className="relative h-[460px] sm:h-[560px] md:h-[640px] w-full overflow-hidden bg-[#24211F]"
      >
        <motion.img
          src="/images/banner-experience.jpg"
          alt="Pan-seared Japanese gyoza plated on deep red ceramic with chopsticks and dipping sauce"
          loading="lazy"
          style={{ y: imageY, scale: imageScale }}
          className="h-[118%] w-full object-cover object-center will-change-transform"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#24211F]/88 via-[#24211F]/48 to-[#24211F]/38"
        />

        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-6 text-center text-[#F8F5EF]">
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-full border border-[#E9B9B8]/40 bg-[#24211F]/50 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E9B9B8] backdrop-blur-sm"
          >
            Seasonal Craft · 旬の味覚
          </motion.p>

          <motion.h2
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-5 max-w-4xl font-display text-3xl sm:text-5xl md:text-6xl font-bold leading-[1.08] tracking-tight"
          >
            FRESHNESS YOU CAN{" "}
            <span className="font-serif italic font-semibold text-[#E9B9B8]">
              TASTE.
            </span>{" "}
            <br className="hidden sm:block" />
            MOMENTS YOU REMEMBER.
          </motion.h2>
        </div>
      </div>
    </section>
  );
}
