"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Heart, Plus, Minus } from "lucide-react";
import { MENU_CATEGORIES, type DishItem } from "@/data/koraData";

export function MenuSection({
  activeCategory,
  onSelectCategory,
  favorites,
  onToggleFavorite,
  onSelectDish,
}: {
  activeCategory: string;
  onSelectCategory: (categoryId: string) => void;
  favorites: string[];
  onToggleFavorite: (dish: DishItem) => void;
  onSelectDish: (dish: DishItem) => void;
}) {
  const shouldReduceMotion = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [filterId, setFilterId] = useState<string>("all");

  const visibleCategories =
    filterId === "all"
      ? MENU_CATEGORIES
      : MENU_CATEGORIES.filter((c) => c.id === filterId);

  const hoveredCategory = MENU_CATEGORIES.find((c) => c.id === hoveredId);

  return (
    <section id="menu" className="relative w-full bg-[#F8F5EF] py-20 lg:py-28">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Top Heading + Category Filter Chips */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#B52C27]">
              Seasonal Curations
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#24211F]">
              EXPLORE OUR MENU
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter menu categories"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              onClick={() => setFilterId("all")}
              aria-pressed={filterId === "all"}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                filterId === "all"
                  ? "bg-[#24211F] text-[#F8F5EF]"
                  : "border border-[#E9DFD5] bg-white text-[#24211F]/75 hover:border-[#B52C27] hover:text-[#B52C27]"
              }`}
            >
              All Categories
            </button>
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setFilterId(cat.id);
                  onSelectCategory(cat.id);
                }}
                aria-pressed={filterId === cat.id}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  filterId === cat.id
                    ? "bg-[#B52C27] text-[#F8F5EF]"
                    : "border border-[#E9DFD5] bg-white text-[#24211F]/75 hover:border-[#B52C27] hover:text-[#B52C27]"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Menu Rows + Floating Preview Anchor */}
        <div className="relative mt-12 border-t border-[#24211F]/15">
          <div className="pointer-events-none hidden lg:block">
            <AnimatePresence>
              {hoveredCategory && (
                <motion.div
                  key={hoveredCategory.id}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, scale: 0.9, rotate: -4, y: 12 }
                  }
                  animate={{ opacity: 1, scale: 1, rotate: -2, y: 0 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.92, y: 8 }
                  }
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="fixed right-12 top-1/2 z-30 -translate-y-1/2 w-72 overflow-hidden rounded-3xl border-4 border-white bg-[#24211F] shadow-[0_28px_70px_rgba(36,33,31,0.28)]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={hoveredCategory.previewImage}
                      alt={hoveredCategory.previewAlt}
                      fetchPriority="low"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="bg-[#24211F] px-4 py-3 text-[#F8F5EF]">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#E9B9B8]">
                      {hoveredCategory.japaneseTitle}
                    </p>
                    <p className="mt-0.5 font-display text-base font-bold">
                      {hoveredCategory.title}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {visibleCategories.map((category) => {
            const isExpanded = activeCategory === category.id;
            const isHovered = hoveredId === category.id;

            return (
              <div
                key={category.id}
                className="border-b border-[#24211F]/15 transition-colors"
                onMouseEnter={() => setHoveredId(category.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <h3 className="m-0">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={`menu-panel-${category.id}`}
                    onClick={() =>
                      onSelectCategory(isExpanded ? "" : category.id)
                    }
                    className={`group flex w-full items-center justify-between gap-4 rounded-2xl px-4 py-6 sm:px-6 sm:py-7 text-left transition-all duration-300 ${
                      isHovered || isExpanded
                        ? "bg-[#B52C27] text-[#F8F5EF] shadow-[0_14px_34px_rgba(181,44,39,0.2)]"
                        : "bg-transparent text-[#24211F]"
                    }`}
                  >
                    <div className="flex items-baseline gap-4 sm:gap-8">
                      <span
                        className={`font-mono text-xs sm:text-sm font-semibold ${
                          isHovered || isExpanded
                            ? "text-[#E9B9B8]"
                            : "text-[#B52C27]"
                        }`}
                      >
                        {category.number}
                      </span>
                      <div>
                        <span className="font-display text-2xl sm:text-4xl font-bold tracking-tight">
                          {category.title}
                        </span>
                        <span
                          className={`ml-3 hidden md:inline font-serif italic text-lg ${
                            isHovered || isExpanded
                              ? "text-[#E9B9B8]"
                              : "text-[#C98D91]"
                          }`}
                        >
                          {category.japaneseTitle}
                        </span>
                        <p
                          className={`mt-1 text-xs sm:text-sm ${
                            isHovered || isExpanded
                              ? "text-[#F8F5EF]/85"
                              : "text-[#24211F]/65"
                          }`}
                        >
                          {category.shortDesc}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span
                        className={`hidden sm:inline-block rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] ${
                          isHovered || isExpanded
                            ? "bg-[#F8F5EF]/15 text-[#F8F5EF]"
                            : "bg-[#E9DFD5]/80 text-[#24211F]/70"
                        }`}
                      >
                        {category.items.length} Dishes
                      </span>

                      <span
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 ${
                          isHovered || isExpanded
                            ? "border-[#F8F5EF]/40 bg-[#F8F5EF] text-[#B52C27] rotate-45"
                            : "border-[#24211F]/20 bg-white text-[#24211F]"
                        }`}
                      >
                        {isExpanded ? (
                          <Minus className="h-4 w-4 -rotate-45" />
                        ) : isHovered ? (
                          <ArrowUpRight className="h-5 w-5" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </span>
                    </div>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      id={`menu-panel-${category.id}`}
                      initial={
                        shouldReduceMotion
                          ? { opacity: 1 }
                          : { opacity: 0, height: 0 }
                      }
                      animate={{ opacity: 1, height: "auto" }}
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, height: 0 }
                      }
                      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-1 gap-4 px-2 py-6 sm:px-4 md:grid-cols-2 lg:grid-cols-3">
                        {category.items.map((dish) => {
                          const isFav = favorites.includes(dish.id);
                          return (
                            <div
                              key={dish.id}
                              className="group/item flex flex-col justify-between rounded-2xl border border-[#E9DFD5] bg-white p-4 transition-all hover:border-[#C98D91] hover:shadow-md"
                            >
                              <div className="flex gap-4">
                                <button
                                  type="button"
                                  onClick={() => onSelectDish(dish)}
                                  className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-[#E9DFD5]"
                                >
                                  <img
                                    src={dish.image}
                                    alt={dish.imageAlt}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover/item:scale-110"
                                  />
                                </button>
                                <div className="flex flex-1 flex-col">
                                  <div className="flex items-start justify-between gap-2">
                                    <button
                                      type="button"
                                      onClick={() => onSelectDish(dish)}
                                      className="text-left font-display text-lg font-bold text-[#24211F] hover:text-[#B52C27]"
                                    >
                                      {dish.name}
                                    </button>
                                    <span className="font-display text-base font-bold text-[#B52C27]">
                                      ${dish.price}
                                    </span>
                                  </div>
                                  <p className="text-[11px] text-[#C98D91]">
                                    {dish.japaneseName}
                                  </p>
                                  <p className="mt-1.5 text-xs leading-relaxed text-[#24211F]/72 line-clamp-2">
                                    {dish.description}
                                  </p>
                                </div>
                              </div>

                              <div className="mt-4 flex items-center justify-between border-t border-[#E9DFD5]/80 pt-3">
                                <div className="flex flex-wrap gap-1.5">
                                  {dish.tags.slice(0, 2).map((tag) => (
                                    <span
                                      key={tag}
                                      className="rounded-full bg-[#F8F5EF] px-2.5 py-0.5 text-[10px] font-semibold text-[#24211F]/80"
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                </div>
                                <div className="flex items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => onSelectDish(dish)}
                                    className="text-[11px] font-semibold uppercase tracking-wider text-[#B52C27] hover:underline"
                                  >
                                    Quick View
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => onToggleFavorite(dish)}
                                    aria-pressed={isFav}
                                    aria-label={
                                      isFav
                                        ? `Remove ${dish.name} from favourites`
                                        : `Save ${dish.name} to favourites`
                                    }
                                    className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition ${
                                      isFav
                                        ? "border-[#B52C27] bg-[#B52C27] text-white"
                                        : "border-[#E9DFD5] bg-[#F8F5EF] text-[#24211F] hover:border-[#B52C27] hover:text-[#B52C27]"
                                    }`}
                                  >
                                    <Heart
                                      className={`h-3.5 w-3.5 ${
                                        isFav ? "fill-current" : ""
                                      }`}
                                    />
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
