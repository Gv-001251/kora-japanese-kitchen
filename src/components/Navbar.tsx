"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Menu, X } from "lucide-react";
import { KoraLogo } from "./DecorativeMotifs";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Our Story", href: "#story" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#highlights" },
  { label: "Contact", href: "#contact" },
];

export function Navbar({
  onOpenReserve,
  onOpenWishlist,
  wishlistCount,
}: {
  onOpenReserve: () => void;
  onOpenWishlist: () => void;
  wishlistCount: number;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "bg-[#F8F5EF]/95 backdrop-blur-md border-b border-[#E9DFD5] shadow-[0_8px_30px_rgba(36,33,31,0.08)]"
            : "bg-gradient-to-b from-[#24211F]/70 via-[#24211F]/35 to-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
          <a href="#home" aria-label="KŌRA Japanese Kitchen Home">
            <KoraLogo variant={scrolled ? "dark" : "light"} />
          </a>

          <nav aria-label="Primary" className="hidden lg:flex items-center gap-9">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-xs font-semibold uppercase tracking-[0.2em] transition-colors ${
                  scrolled
                    ? "text-[#24211F]/85 hover:text-[#B52C27]"
                    : "text-[#F8F5EF]/92 hover:text-[#E9B9B8]"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label={`View saved favourites (${wishlistCount})`}
              className={`relative inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
                scrolled
                  ? "border-[#24211F]/15 bg-white text-[#24211F] hover:border-[#B52C27] hover:text-[#B52C27]"
                  : "border-[#F8F5EF]/25 bg-[#24211F]/40 text-[#F8F5EF] backdrop-blur-sm hover:border-[#E9B9B8]"
              }`}
            >
              <Heart
                className={`h-3.5 w-3.5 ${
                  wishlistCount > 0
                    ? "fill-[#B52C27] text-[#B52C27]"
                    : "currentColor"
                }`}
              />
              <span className="hidden sm:inline">Saved</span>
              <span
                className={`inline-flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-bold ${
                  scrolled
                    ? "bg-[#E9B9B8]/70 text-[#24211F]"
                    : "bg-[#B52C27] text-[#F8F5EF]"
                }`}
              >
                {wishlistCount}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenReserve}
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#B52C27] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F5EF] shadow-sm transition-transform duration-200 hover:scale-[1.03] hover:bg-[#96221E] active:scale-[0.98]"
            >
              Reserve a Table
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border lg:hidden ${
                scrolled
                  ? "border-[#24211F]/15 bg-white text-[#24211F]"
                  : "border-[#F8F5EF]/25 bg-[#24211F]/50 text-[#F8F5EF]"
              }`}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile animated drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-[68px] z-40 border-b border-[#E9DFD5] bg-[#F8F5EF]/98 px-6 py-6 shadow-2xl backdrop-blur-lg lg:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-2">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium text-[#24211F] transition hover:bg-[#E9B9B8]/25 hover:text-[#B52C27]"
                >
                  <span>{link.label}</span>
                  <span className="text-xs text-[#C98D91]">0{i + 1}</span>
                </motion.a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenReserve();
                }}
                className="mt-3 w-full rounded-full bg-[#B52C27] py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F8F5EF]"
              >
                Reserve a Table
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
