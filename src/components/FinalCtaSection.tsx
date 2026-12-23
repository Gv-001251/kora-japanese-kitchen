"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import { SakuraPetals } from "./DecorativeMotifs";

export function FinalCtaSection({
  onOpenReserve,
}: {
  onOpenReserve: () => void;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#F8F5EF] via-[#E9B9B8]/30 to-[#E9DFD5] py-24 lg:py-32">
      <SakuraPetals />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Food Photograph */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -24, rotate: -3 }}
            whileInView={{ opacity: 1, x: 0, rotate: -2 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8 }}
            className="hidden lg:block lg:col-span-3"
          >
            <div className="overflow-hidden rounded-3xl border-4 border-white bg-white shadow-xl">
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src="/images/cta-left.jpg"
                  alt="Crispy golden sushi rolls plated cleanly for evening dining"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
          </motion.div>

          {/* Center Conversion Copy & Buttons */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7 }}
            className="text-center lg:col-span-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#B52C27]">
              Reserve Your Evening
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.06] text-[#24211F]">
              CRAVING SOMETHING{" "}
              <span className="font-serif italic font-semibold text-[#B52C27]">
                FRESH?
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-base sm:text-lg leading-relaxed text-[#24211F]/78">
              Your next favourite dining experience is just a reservation away.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={onOpenReserve}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#B52C27] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F5EF] shadow-[0_14px_30px_rgba(181,44,39,0.28)] transition-all duration-300 hover:scale-[1.03] hover:bg-[#96221E]"
              >
                <Calendar className="h-4 w-4" />
                <span>Reserve a Table</span>
              </button>

              <a
                href="#menu"
                className="group inline-flex items-center gap-2 rounded-full border border-[#24211F]/25 bg-white/90 px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#24211F] transition-all duration-300 hover:border-[#B52C27] hover:text-[#B52C27]"
              >
                <span>Explore the Menu</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>

          {/* Right Food Photograph */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: 24, rotate: 3 }}
            whileInView={{ opacity: 1, x: 0, rotate: 2 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8 }}
            className="hidden lg:block lg:col-span-3"
          >
            <div className="overflow-hidden rounded-3xl border-4 border-white bg-white shadow-xl">
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src="/images/cta-right.jpg"
                  alt="Ceremonial Japanese matcha bowl and bamboo whisk preparation"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
          </motion.div>

          {/* Mobile Side-by-Side Preview Strip */}
          <div className="grid grid-cols-2 gap-4 lg:hidden">
            <div className="overflow-hidden rounded-2xl border-2 border-white shadow-md aspect-[4/3]">
              <img
                src="/images/cta-left.jpg"
                alt="Crispy golden sushi rolls plated cleanly"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-2xl border-2 border-white shadow-md aspect-[4/3]">
              <img
                src="/images/cta-right.jpg"
                alt="Ceremonial Japanese matcha preparation"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
