"use client";

import { useState } from "react";
import { CheckCircle2, Mail, MapPin, Phone, Clock } from "lucide-react";
import { MENU_CATEGORIES } from "@/data/koraData";
import { KoraLogo } from "./DecorativeMotifs";

export function FooterSection({
  onSelectCategory,
  onOpenReserve,
}: {
  onSelectCategory: (categoryId: string) => void;
  onOpenReserve: () => void;
}) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    setErrorMsg("");
    setSubscribed(true);
    setEmail("");
  };

  const handleJumpCategory = (categoryId: string) => {
    onSelectCategory(categoryId);
    const el = document.getElementById("menu");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      className="w-full bg-[#24211F] text-[#F8F5EF]"
    >
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column + Newsletter */}
          <div className="lg:col-span-4">
            <KoraLogo variant="light" showSubtitle />
            <p className="mt-5 text-sm leading-relaxed text-[#F8F5EF]/75">
              KŌRA is a contemporary Japanese dining experience celebrating
              authentic flavours, carefully crafted dishes and the art of
              beautiful presentation.
            </p>

            {/* Newsletter Subscription UI */}
            <div className="mt-7 rounded-2xl border border-[#F8F5EF]/12 bg-white/5 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E9B9B8]">
                Seasonal Tasting Notes
              </p>
              <p className="mt-1 text-xs text-[#F8F5EF]/70">
                Join our demo mailing list for seasonal omakase updates.
              </p>
              {subscribed ? (
                <div
                  role="status"
                  className="mt-3 flex items-center gap-2 rounded-xl bg-[#B52C27]/25 px-3.5 py-2.5 text-xs font-medium text-[#E9B9B8]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>
                    Demo subscription confirmed! Thank you for joining KŌRA.
                  </span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} noValidate className="mt-3">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="newsletter-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-full border border-[#F8F5EF]/20 bg-[#24211F] px-4 py-2.5 text-xs text-[#F8F5EF] placeholder:text-[#F8F5EF]/45 focus:border-[#E9B9B8] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="shrink-0 rounded-full bg-[#B52C27] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#96221E]"
                    >
                      Join
                    </button>
                  </div>
                  {errorMsg && (
                    <p className="mt-2 text-xs text-[#E9B9B8]">{errorMsg}</p>
                  )}
                </form>
              )}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="sm:col-span-6 lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E9B9B8]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F8F5EF]/80">
              <li>
                <a href="#home" className="transition hover:text-[#E9B9B8]">
                  Home
                </a>
              </li>
              <li>
                <a href="#story" className="transition hover:text-[#E9B9B8]">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#menu" className="transition hover:text-[#E9B9B8]">
                  Menu
                </a>
              </li>
              <li>
                <a
                  href="#highlights"
                  className="transition hover:text-[#E9B9B8]"
                >
                  Gallery
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenReserve}
                  className="transition hover:text-[#E9B9B8]"
                >
                  Reserve a Table
                </button>
              </li>
            </ul>
          </div>

          {/* Menu Category Quick Links */}
          <div className="sm:col-span-6 lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E9B9B8]">
              Menu Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F8F5EF]/80">
              {MENU_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => handleJumpCategory(cat.id)}
                    className="text-left transition hover:text-[#E9B9B8]"
                  >
                    {cat.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Demo Hours & Placeholder Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E9B9B8]">
              Hours &amp; Contact (Demo)
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-[#F8F5EF]/80">
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C98D91]" />
                <div>
                  <p className="font-medium text-[#F8F5EF]">
                    Editable Demo Hours
                  </p>
                  <p className="text-xs text-[#F8F5EF]/68">
                    Tue–Thu: 5:00 PM – 10:30 PM
                  </p>
                  <p className="text-xs text-[#F8F5EF]/68">
                    Fri–Sun: 12:00 PM – 11:30 PM
                  </p>
                  <p className="text-xs text-[#F8F5EF]/50">
                    Monday: Closed
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C98D91]" />
                <span className="text-xs leading-relaxed">
                  248 Sakura Row, Arts District (Demo Placeholder Address)
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C98D91]" />
                <span className="text-xs">+1 (555) 014-8920 (Demo)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#C98D91]" />
                <span className="text-xs">reservations@kora-kitchen.demo</span>
              </li>
            </ul>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              {[
                { name: "Instagram", href: "https://instagram.com" },
                { name: "Facebook", href: "https://facebook.com" },
                { name: "Pinterest", href: "https://pinterest.com" },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`KŌRA on ${social.name} (demo link)`}
                  className="rounded-full border border-[#F8F5EF]/20 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#F8F5EF]/80 transition hover:border-[#E9B9B8] hover:bg-[#E9B9B8] hover:text-[#24211F]"
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Lumer Labs Credit */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#F8F5EF]/15 pt-7 text-xs text-[#F8F5EF]/60 sm:flex-row">
          <p>
            © 2026 KŌRA Japanese Kitchen. Fictional brand showcase — demo
            portfolio content.
          </p>
          <p className="font-medium text-[#E9B9B8]">
            Designed &amp; Developed by Lumer Labs.
          </p>
        </div>
      </div>
    </footer>
  );
}
