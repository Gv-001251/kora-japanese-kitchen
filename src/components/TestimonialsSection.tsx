"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/koraData";

export function TestimonialsSection() {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const prevSlide = () => {
    setActiveIndex((prev) =>
      prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setActiveIndex((prev) =>
      prev === TESTIMONIALS.length - 1 ? 0 : prev + 1
    );
  };

  const current = TESTIMONIALS[activeIndex];

  return (
    <section
      id="testimonials"
      className="w-full bg-white py-20 lg:py-28 border-t border-[#E9DFD5]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#E9B9B8]/35 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B52C27]">
              <span>From Our Clients · Sample Portfolio Reviews</span>
            </div>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#24211F]">
              EXPERIENCES WORTH SHARING.
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#24211F]/20 bg-[#F8F5EF] text-[#24211F] transition hover:border-[#B52C27] hover:bg-[#B52C27] hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#24211F]/20 bg-[#F8F5EF] text-[#24211F] transition hover:border-[#B52C27] hover:bg-[#B52C27] hover:text-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Active Spotlight Carousel Banner */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-[#E9DFD5] bg-[#F8F5EF]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, x: 24 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: -24 }
              }
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 items-center lg:grid-cols-12"
            >
              <div className="relative aspect-[16/10] lg:aspect-auto lg:h-full lg:col-span-5 overflow-hidden bg-[#24211F]">
                <img
                  src={current.image}
                  alt={current.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-7 sm:p-10 lg:col-span-7">
                <div className="flex items-center justify-between gap-4">
                  <div
                    className="flex items-center gap-1"
                    aria-label={`${current.rating} out of 5 stars (sample rating)`}
                  >
                    {Array.from({ length: current.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-[#B52C27] text-[#B52C27]"
                      />
                    ))}
                  </div>
                  <Quote className="h-8 w-8 text-[#E9B9B8]" aria-hidden="true" />
                </div>

                <blockquote className="mt-5 font-serif italic text-2xl sm:text-3xl leading-snug text-[#24211F]">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#E9DFD5] pt-5">
                  <div>
                    <p className="font-display text-lg font-bold text-[#24211F]">
                      {current.name}
                    </p>
                    <p className="text-xs text-[#24211F]/65">{current.role}</p>
                  </div>
                  <span className="rounded-full bg-white px-4 py-1.5 text-xs font-medium text-[#B52C27] border border-[#E9DFD5]">
                    {current.dishOrdered}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* All Three Sample Cards */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group flex flex-col justify-between rounded-2xl border p-5 text-left transition-all ${
                  isSelected
                    ? "border-[#B52C27] bg-[#E9B9B8]/20 shadow-sm"
                    : "border-[#E9DFD5] bg-[#F8F5EF]/70 hover:border-[#C98D91]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    className="h-12 w-12 shrink-0 rounded-full object-cover border border-white shadow-sm"
                  />
                  <div>
                    <p className="font-display text-base font-bold text-[#24211F]">
                      {item.name}
                    </p>
                    <div className="mt-0.5 flex items-center gap-0.5">
                      {Array.from({ length: item.rating }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="h-3 w-3 fill-[#B52C27] text-[#B52C27]"
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#24211F]/75 line-clamp-2">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
