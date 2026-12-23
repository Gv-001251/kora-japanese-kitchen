"use client";

import { useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { JapaneseLanternSvg, SakuraPetals } from "./DecorativeMotifs";

export function CinematicIntro({
  show,
  onComplete,
}: {
  show: boolean;
  onComplete: () => void;
}) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!show) return;
    if (shouldReduceMotion) {
      onComplete();
      return;
    }

    const timer = setTimeout(() => {
      onComplete();
    }, 2500);

    return () => clearTimeout(timer);
  }, [show, shouldReduceMotion, onComplete]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="region"
          aria-label="KŌRA introductory showcase"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: "-4%",
            transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#F8F5EF]"
        >
          {/* Step 1: Full-screen culinary photograph fading in with soft pink-ivory veil */}
          <motion.div
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <img
              src="/images/intro-sushi.jpg"
              alt="Artisan sushi handcrafted with precision"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#F8F5EF]/88 via-[#E9B9B8]/78 to-[#F8F5EF]/92 backdrop-blur-[2px]" />
          </motion.div>

          {/* Step 2: Hanging Japanese paper lanterns & drifting sakura petals */}
          <motion.div
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 0.85, y: 0 }}
            transition={{ duration: 1.0, delay: 0.15 }}
            className="pointer-events-none absolute top-0 left-8 md:left-20"
          >
            <JapaneseLanternSvg className="w-12 md:w-16" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 0.75, y: 0 }}
            transition={{ duration: 1.1, delay: 0.28 }}
            className="pointer-events-none absolute top-0 right-10 md:right-24"
          >
            <JapaneseLanternSvg className="w-10 md:w-14" />
          </motion.div>

          <SakuraPetals density="rich" />

          {/* Step 3: Chopsticks holding sushi emblem + KŌRA text reveal */}
          <div className="relative z-10 flex flex-col items-center px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mb-5 flex items-center justify-center"
            >
              {/* Stylized chopsticks & sushi crest */}
              <svg
                width="92"
                height="56"
                viewBox="0 0 92 56"
                fill="none"
                aria-hidden="true"
              >
                <motion.line
                  x1="10"
                  y1="14"
                  x2="78"
                  y2="28"
                  stroke="#24211F"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.7, delay: 0.35 }}
                />
                <motion.line
                  x1="10"
                  y1="26"
                  x2="78"
                  y2="34"
                  stroke="#24211F"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.7, delay: 0.42 }}
                />
                <motion.rect
                  x="56"
                  y="24"
                  width="24"
                  height="14"
                  rx="7"
                  fill="#B52C27"
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.55 }}
                />
                <motion.path
                  d="M60 31C64 27.5 72 27.5 76 31"
                  stroke="#F8F5EF"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.8 }}
                  transition={{ delay: 0.7 }}
                />
              </svg>
            </motion.div>

            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.85,
                  delay: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-display text-5xl sm:text-7xl md:text-8xl font-bold tracking-[0.28em] text-[#24211F] pl-[0.28em]"
              >
                KŌRA
              </motion.h2>
            </div>

            <motion.p
              initial={{ opacity: 0, letterSpacing: "0.5em" }}
              animate={{ opacity: 1, letterSpacing: "0.34em" }}
              transition={{ duration: 0.9, delay: 0.85 }}
              className="mt-3 text-xs sm:text-sm font-semibold uppercase text-[#B52C27]"
            >
              Japanese Kitchen
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 0.85, y: 0 }}
              transition={{ duration: 0.7, delay: 1.15 }}
              className="mt-4 font-serif italic text-lg sm:text-xl text-[#24211F]"
            >
              A Taste of Japan. Made for Every Moment.
            </motion.p>

            <motion.button
              type="button"
              onClick={onComplete}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
              className="mt-10 rounded-full border border-[#24211F]/20 bg-[#F8F5EF]/80 px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#24211F] transition hover:border-[#B52C27] hover:bg-[#B52C27] hover:text-[#F8F5EF]"
            >
              Enter Experience
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
