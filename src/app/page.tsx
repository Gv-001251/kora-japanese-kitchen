"use client";

import { useCallback, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart } from "lucide-react";
import { MENU_CATEGORIES, CHEF_SELECTIONS, type DishItem } from "@/data/koraData";
import { CinematicIntro } from "@/components/CinematicIntro";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { HighlightsSection } from "@/components/HighlightsSection";
import { ChefSelectionSection } from "@/components/ChefSelectionSection";
import { MenuSection } from "@/components/MenuSection";
import { StorySection } from "@/components/StorySection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { EditorialBanner } from "@/components/EditorialBanner";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { FooterSection } from "@/components/FooterSection";
import {
  DishQuickViewModal,
  ReservationModal,
  StoryModal,
  WishlistModal,
} from "@/components/KoraModals";

export default function HomePage() {
  const [introDone, setIntroDone] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>("signature-rolls");
  const [favorites, setFavorites] = useState<string[]>(["signature-salmon-roll"]);
  const [selectedDish, setSelectedDish] = useState<DishItem | null>(null);
  const [reserveOpen, setReserveOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [storyOpen, setStoryOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const allUniqueDishes = useMemo(() => {
    const map = new Map<string, DishItem>();
    for (const d of CHEF_SELECTIONS) map.set(d.id, d);
    for (const cat of MENU_CATEGORIES) {
      for (const d of cat.items) map.set(d.id, d);
    }
    return Array.from(map.values());
  }, []);

  const savedDishes = useMemo(
    () => allUniqueDishes.filter((d) => favorites.includes(d.id)),
    [allUniqueDishes, favorites]
  );

  const handleToggleFavorite = useCallback((dish: DishItem) => {
    setFavorites((prev) => {
      const exists = prev.includes(dish.id);
      const next = exists
        ? prev.filter((id) => id !== dish.id)
        : [...prev, dish.id];
      setToastMessage(
        exists
          ? `Removed ${dish.name} from saved dishes`
          : `Saved ${dish.name} to your tasting wishlist`
      );
      setTimeout(() => {
        setToastMessage((curr) =>
          curr && curr.includes(dish.name) ? null : curr
        );
      }, 2800);
      return next;
    });
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#24211F]">
      {/* Skip link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#B52C27] focus:px-5 focus:py-2.5 focus:text-xs focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      {/* Section 01 — Cinematic Opening Intro */}
      <CinematicIntro show={!introDone} onComplete={handleIntroComplete} />

      {/* Floating Navigation Bar */}
      <Navbar
        onOpenReserve={() => setReserveOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        wishlistCount={favorites.length}
      />

      {/* Main Content Landmarks */}
      <main id="main-content" tabIndex={-1} className="outline-none">
        {/* Section 02 — Hero */}
        <HeroSection
          onOpenReserve={() => setReserveOpen(true)}
          onSelectCategory={(id) => setActiveCategory(id)}
        />

        {/* Section 03 — Restaurant Highlights / Editorial Statistics */}
        <HighlightsSection />

        {/* Section 04 — Chef's Selection */}
        <ChefSelectionSection
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onSelectDish={(dish) => setSelectedDish(dish)}
        />

        {/* Section 05 — Interactive Explore Our Menu */}
        <MenuSection
          activeCategory={activeCategory}
          onSelectCategory={(id) => setActiveCategory(id)}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onSelectDish={(dish) => setSelectedDish(dish)}
        />

        {/* Section 06 — Restaurant Story */}
        <StorySection onOpenStory={() => setStoryOpen(true)} />

        {/* Section 07 — Testimonials */}
        <TestimonialsSection />

        {/* Section 08 — Editorial Parallax Banner */}
        <EditorialBanner />

        {/* Section 09 — Final CTA */}
        <FinalCtaSection onOpenReserve={() => setReserveOpen(true)} />
      </main>

      {/* Section 10 — Footer */}
      <FooterSection
        onSelectCategory={(id) => setActiveCategory(id)}
        onOpenReserve={() => setReserveOpen(true)}
      />

      {/* Accessible Live-Region Toast Feedback */}
      <div aria-live="polite" className="pointer-events-none fixed bottom-5 right-5 z-40">
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.95 }}
              className="flex items-center gap-2.5 rounded-full border border-[#E9B9B8] bg-[#24211F] px-5 py-3 text-xs font-medium text-[#F8F5EF] shadow-xl"
            >
              <Heart className="h-3.5 w-3.5 fill-[#B52C27] text-[#B52C27]" />
              <span>{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Native <dialog> Modals */}
      <ReservationModal
        open={reserveOpen}
        onClose={() => setReserveOpen(false)}
      />

      <DishQuickViewModal
        dish={selectedDish}
        isFav={selectedDish ? favorites.includes(selectedDish.id) : false}
        onToggleFavorite={handleToggleFavorite}
        onClose={() => setSelectedDish(null)}
        onOpenReserve={() => setReserveOpen(true)}
      />

      <WishlistModal
        open={wishlistOpen}
        savedDishes={savedDishes}
        onClose={() => setWishlistOpen(false)}
        onRemoveDish={handleToggleFavorite}
        onSelectDish={(dish) => setSelectedDish(dish)}
        onOpenReserve={() => setReserveOpen(true)}
      />

      <StoryModal
        open={storyOpen}
        onClose={() => setStoryOpen(false)}
        onOpenReserve={() => setReserveOpen(true)}
      />
    </div>
  );
}
