"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Eye, Heart, Star } from "lucide-react";
import { CHEF_SELECTIONS, type DishItem } from "@/data/koraData";

export function ChefSelectionSection({
  favorites,
  onToggleFavorite,
  onSelectDish,
}: {
  favorites: string[];
  onToggleFavorite: (dish: DishItem) => void;
  onSelectDish: (dish: DishItem) => void;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="chef-selection"
      className="w-full bg-white py-20 lg:py-28 border-y border-[#E9DFD5]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65 }}
          className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#B52C27]">
              Signature Creations
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#24211F]">
              THE CHEF&apos;S SELECTION
            </h2>
          </div>
          <p className="max-w-md font-serif italic text-xl sm:text-2xl text-[#24211F]/78">
            A collection of flavours worth coming back for.
          </p>
        </motion.div>

        {/* Four Food Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CHEF_SELECTIONS.map((dish, index) => {
            const isFav = favorites.includes(dish.id);
            return (
              <motion.article
                key={dish.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-[#E9DFD5] bg-[#F8F5EF] p-4 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C98D91] hover:shadow-[0_20px_48px_rgba(36,33,31,0.10)]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#E9DFD5]">
                  <img
                    src={dish.image}
                    alt={dish.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#24211F]/40 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-80" />

                  {dish.sampleRating && (
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#F8F5EF]/92 px-2.5 py-1 text-[10px] font-semibold text-[#24211F] backdrop-blur-sm">
                      <Star className="h-3 w-3 fill-[#B52C27] text-[#B52C27]" />
                      <span>{dish.sampleRating}</span>
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => onToggleFavorite(dish)}
                    aria-pressed={isFav}
                    aria-label={
                      isFav
                        ? `Remove ${dish.name} from favourites`
                        : `Add ${dish.name} to favourites`
                    }
                    className={`absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition-all duration-200 hover:scale-110 ${
                      isFav
                        ? "bg-[#B52C27] text-white shadow-md"
                        : "bg-white/90 text-[#24211F] hover:bg-[#B52C27] hover:text-white"
                    }`}
                  >
                    <Heart
                      className={`h-4 w-4 ${isFav ? "fill-current" : ""}`}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectDish(dish)}
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#24211F]/85 px-3 py-1.5 text-[11px] font-semibold text-[#F8F5EF] backdrop-blur-sm transition hover:bg-[#B52C27]"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>Quick View</span>
                  </button>
                </div>

                <div className="mt-4 flex flex-1 flex-col justify-between px-1 pb-1">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl font-bold text-[#24211F] group-hover:text-[#B52C27] transition-colors">
                        {dish.name}
                      </h3>
                      <span className="shrink-0 font-display text-lg font-bold text-[#B52C27]">
                        ${dish.price}
                      </span>
                    </div>
                    <p className="text-[11px] font-medium tracking-wider text-[#C98D91]">
                      {dish.japaneseName}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#24211F]/74 line-clamp-3">
                      {dish.description}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E9DFD5] pt-3">
                    <div className="flex flex-wrap gap-1.5">
                      {dish.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#E9B9B8]/35 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#24211F]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectDish(dish)}
                      className="text-xs font-semibold text-[#B52C27] underline-offset-4 hover:underline"
                    >
                      Details
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
