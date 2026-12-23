"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Calendar, CheckCircle2, Heart, Trash2, Users, X } from "lucide-react";
import { type DishItem } from "@/data/koraData";

function useNativeModal(open: boolean, onClose: () => void) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };

    dialog.addEventListener("close", handleClose);

    // Light dismiss fallback for browsers lacking closedby="any"
    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e) && dialog.open) {
        dialog.close();
      }
      pressedOutside = false;
    };

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, [onClose]);

  return dialogRef;
}

export function ReservationModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const titleId = useId();
  const nameId = useId();
  const emailId = useId();
  const dateId = useId();
  const timeId = useId();
  const guestsId = useId();
  const seatingId = useId();
  const dialogRef = useNativeModal(open, onClose);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("2026-12-26");
  const [time, setTime] = useState("7:30 PM");
  const [partySize, setPartySize] = useState("2 Guests");
  const [seating, setSeating] = useState("Main Dining Room");
  const [submitted, setSubmitted] = useState(false);

  const handleResetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby={titleId}
      className="m-auto w-[calc(100%-1.5rem)] max-w-lg rounded-[32px] border border-[#E9DFD5] bg-[#F8F5EF] p-0 text-[#24211F] shadow-2xl"
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#B52C27]">
              Portfolio Demo Booking
            </p>
            <h1
              id={titleId}
              className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#24211F]"
            >
              Reserve Your Table
            </h1>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close reservation dialog"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#24211F]/15 bg-white text-[#24211F] transition hover:border-[#B52C27] hover:text-[#B52C27]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-6 rounded-3xl border border-[#C98D91]/40 bg-white p-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E9B9B8]/40 text-[#B52C27]">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-display text-2xl font-bold text-[#24211F]">
              Demo Confirmation Ready
            </h2>
            <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-[#B52C27]">
              Demonstration Only — No Real Booking Made
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#24211F]/78">
              Thank you, <span className="font-semibold">{name || "Guest"}</span>.
              Your sample table preview for{" "}
              <span className="font-semibold">{partySize}</span> on{" "}
              <span className="font-semibold">{date}</span> at{" "}
              <span className="font-semibold">{time}</span> ({seating}) has been
              recorded locally for preview.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="rounded-full border border-[#24211F]/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#24211F] hover:border-[#B52C27]"
              >
                Edit Demo Request
              </button>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="rounded-full bg-[#B52C27] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#96221E]"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor={nameId}
                  className="block text-xs font-semibold uppercase tracking-wider text-[#24211F]/75"
                >
                  Full Name
                </label>
                <input
                  id={nameId}
                  type="text"
                  required
                  autoFocus
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Kenji Sato"
                  className="mt-1.5 w-full rounded-2xl border border-[#E9DFD5] bg-white px-4 py-3 text-sm text-[#24211F] focus:border-[#B52C27] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor={emailId}
                  className="block text-xs font-semibold uppercase tracking-wider text-[#24211F]/75"
                >
                  Email (Optional)
                </label>
                <input
                  id={emailId}
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="guest@example.com"
                  className="mt-1.5 w-full rounded-2xl border border-[#E9DFD5] bg-white px-4 py-3 text-sm text-[#24211F] focus:border-[#B52C27] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor={dateId}
                  className="block text-xs font-semibold uppercase tracking-wider text-[#24211F]/75"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#B52C27]" /> Date
                  </span>
                </label>
                <input
                  id={dateId}
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="mt-1.5 w-full rounded-2xl border border-[#E9DFD5] bg-white px-4 py-3 text-sm text-[#24211F] focus:border-[#B52C27] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor={timeId}
                  className="block text-xs font-semibold uppercase tracking-wider text-[#24211F]/75"
                >
                  Preferred Time
                </label>
                <select
                  id={timeId}
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="mt-1.5 w-full rounded-2xl border border-[#E9DFD5] bg-white px-4 py-3 text-sm text-[#24211F] focus:border-[#B52C27] focus:outline-none"
                >
                  <option>5:30 PM</option>
                  <option>6:30 PM</option>
                  <option>7:30 PM</option>
                  <option>8:30 PM</option>
                  <option>9:15 PM</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor={guestsId}
                  className="block text-xs font-semibold uppercase tracking-wider text-[#24211F]/75"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-[#B52C27]" /> Party Size
                  </span>
                </label>
                <select
                  id={guestsId}
                  value={partySize}
                  onChange={(e) => setPartySize(e.target.value)}
                  className="mt-1.5 w-full rounded-2xl border border-[#E9DFD5] bg-white px-4 py-3 text-sm text-[#24211F] focus:border-[#B52C27] focus:outline-none"
                >
                  <option>1 Guest</option>
                  <option>2 Guests</option>
                  <option>3 Guests</option>
                  <option>4 Guests</option>
                  <option>6 Guests</option>
                  <option>8 Guests</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor={seatingId}
                  className="block text-xs font-semibold uppercase tracking-wider text-[#24211F]/75"
                >
                  Seating Preference
                </label>
                <select
                  id={seatingId}
                  value={seating}
                  onChange={(e) => setSeating(e.target.value)}
                  className="mt-1.5 w-full rounded-2xl border border-[#E9DFD5] bg-white px-4 py-3 text-sm text-[#24211F] focus:border-[#B52C27] focus:outline-none"
                >
                  <option>Main Dining Room</option>
                  <option>Hinoki Omakase Counter</option>
                  <option>Lantern Courtyard</option>
                </select>
              </div>
            </div>

            <p className="rounded-xl bg-[#E9B9B8]/30 px-3.5 py-2.5 text-xs text-[#24211F]/80">
              Note: This is an interactive portfolio demonstration form.
              Submitting displays a sample confirmation only.
            </p>

            <button
              type="submit"
              className="w-full rounded-full bg-[#B52C27] py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F8F5EF] shadow-md transition hover:bg-[#96221E]"
            >
              Preview Demo Confirmation
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
}

export function DishQuickViewModal({
  dish,
  isFav,
  onToggleFavorite,
  onClose,
  onOpenReserve,
}: {
  dish: DishItem | null;
  isFav: boolean;
  onToggleFavorite: (dish: DishItem) => void;
  onClose: () => void;
  onOpenReserve: () => void;
}) {
  const titleId = useId();
  const dialogRef = useNativeModal(Boolean(dish), onClose);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby={titleId}
      className="m-auto w-[calc(100%-1.5rem)] max-w-2xl overflow-hidden rounded-[32px] border border-[#E9DFD5] bg-[#F8F5EF] p-0 text-[#24211F] shadow-2xl"
    >
      {dish && (
        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="relative aspect-[4/3] md:aspect-auto md:col-span-5 bg-[#24211F]">
            <img
              src={dish.image}
              alt={dish.imageAlt}
              fetchPriority="low"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="p-6 sm:p-8 md:col-span-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B52C27]">
                  {dish.category}
                </p>
                <h1
                  id={titleId}
                  className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#24211F]"
                >
                  {dish.name}
                </h1>
                <p className="text-xs text-[#C98D91]">{dish.japaneseName}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dish quick view"
                autoFocus
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#24211F]/15 bg-white text-[#24211F] hover:border-[#B52C27] hover:text-[#B52C27]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 flex items-center gap-3">
              <span className="font-display text-2xl font-bold text-[#B52C27]">
                ${dish.price}
              </span>
              {dish.sampleRating && (
                <span className="rounded-full bg-[#E9B9B8]/40 px-3 py-1 text-[11px] font-semibold text-[#24211F]">
                  {dish.sampleRating}
                </span>
              )}
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#24211F]/80">
              {dish.description}
            </p>

            <div className="mt-4 rounded-2xl bg-white p-4 border border-[#E9DFD5]">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B52C27]">
                Key Ingredients
              </p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {dish.ingredients.map((ing) => (
                  <li
                    key={ing}
                    className="rounded-full bg-[#F8F5EF] px-2.5 py-1 text-xs text-[#24211F]/80"
                  >
                    {ing}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-[#24211F]/65">
                <strong className="text-[#24211F]">Allergens:</strong>{" "}
                {dish.allergens}
              </p>
              <p className="mt-1.5 font-serif italic text-sm text-[#24211F]/78">
                &ldquo;{dish.chefNote}&rdquo;
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onToggleFavorite(dish)}
                aria-pressed={isFav}
                className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-xs font-semibold uppercase tracking-wider transition ${
                  isFav
                    ? "border-[#B52C27] bg-[#B52C27] text-white"
                    : "border-[#24211F]/20 bg-white text-[#24211F] hover:border-[#B52C27]"
                }`}
              >
                <Heart className={`h-3.5 w-3.5 ${isFav ? "fill-current" : ""}`} />
                <span>{isFav ? "Saved" : "Save"}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenReserve();
                }}
                className="flex-1 rounded-full bg-[#24211F] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#F8F5EF] transition hover:bg-[#B52C27]"
              >
                Reserve to Experience
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

export function WishlistModal({
  open,
  savedDishes,
  onClose,
  onRemoveDish,
  onSelectDish,
  onOpenReserve,
}: {
  open: boolean;
  savedDishes: DishItem[];
  onClose: () => void;
  onRemoveDish: (dish: DishItem) => void;
  onSelectDish: (dish: DishItem) => void;
  onOpenReserve: () => void;
}) {
  const titleId = useId();
  const dialogRef = useNativeModal(open, onClose);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby={titleId}
      className="m-auto w-[calc(100%-1.5rem)] max-w-lg rounded-[32px] border border-[#E9DFD5] bg-[#F8F5EF] p-0 text-[#24211F] shadow-2xl"
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#B52C27]">
              Tasting Wishlist
            </p>
            <h1
              id={titleId}
              className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#24211F]"
            >
              Your Saved Dishes ({savedDishes.length})
            </h1>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved dishes dialog"
            autoFocus
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#24211F]/15 bg-white text-[#24211F] hover:border-[#B52C27]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {savedDishes.length === 0 ? (
          <div className="mt-6 rounded-3xl border border-[#E9DFD5] bg-white p-8 text-center">
            <Heart className="mx-auto h-8 w-8 text-[#C98D91]" />
            <p className="mt-3 font-display text-lg font-bold">
              No dishes saved yet
            </p>
            <p className="mt-1 text-sm text-[#24211F]/70">
              Tap the heart icon on any dish in Chef&apos;s Selection or Explore
              Our Menu to build your tasting list.
            </p>
            <a
              href="#menu"
              onClick={onClose}
              className="mt-5 inline-block rounded-full bg-[#B52C27] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white"
            >
              Browse Menu
            </a>
          </div>
        ) : (
          <>
            <ul className="mt-6 max-h-80 space-y-3 overflow-y-auto pr-1">
              {savedDishes.map((dish) => (
                <li
                  key={dish.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-[#E9DFD5] bg-white p-3"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectDish(dish);
                    }}
                    className="flex items-center gap-3 text-left"
                  >
                    <img
                      src={dish.image}
                      alt={dish.imageAlt}
                      className="h-14 w-14 rounded-xl object-cover"
                    />
                    <div>
                      <p className="font-display text-base font-bold text-[#24211F] hover:text-[#B52C27]">
                        {dish.name}
                      </p>
                      <p className="text-xs font-semibold text-[#B52C27]">
                        ${dish.price} · {dish.category}
                      </p>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveDish(dish)}
                    aria-label={`Remove ${dish.name} from saved`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#24211F]/60 transition hover:bg-[#E9B9B8]/30 hover:text-[#B52C27]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenReserve();
              }}
              className="mt-6 w-full rounded-full bg-[#B52C27] py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#96221E]"
            >
              Reserve a Table for This Tasting
            </button>
          </>
        )}
      </div>
    </dialog>
  );
}

export function StoryModal({
  open,
  onClose,
  onOpenReserve,
}: {
  open: boolean;
  onClose: () => void;
  onOpenReserve: () => void;
}) {
  const titleId = useId();
  const dialogRef = useNativeModal(open, onClose);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby={titleId}
      className="m-auto w-[calc(100%-1.5rem)] max-w-2xl rounded-[32px] border border-[#E9DFD5] bg-[#F8F5EF] p-0 text-[#24211F] shadow-2xl"
    >
      <div className="p-6 sm:p-9">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#B52C27]">
              The KŌRA Philosophy · 理念
            </p>
            <h1
              id={titleId}
              className="mt-1 font-display text-2xl sm:text-4xl font-bold text-[#24211F]"
            >
              A Contemporary Sanctuary of Taste
            </h1>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close story dialog"
            autoFocus
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#24211F]/15 bg-white text-[#24211F] hover:border-[#B52C27]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-[#24211F]/80">
          <p>
            Named for the quiet elegance of seasonal gatherings, KŌRA Japanese
            Kitchen brings together timeless Edomae sushi sensibilities and
            contemporary architectural calm.
          </p>
          <p>
            Our kitchen honors three daily pillars: rice seasoned gently with
            aged Kyoto red vinegar, fish aged and sliced to bring out natural
            sweetness, and hospitality shaped around unhurried moments.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            {
              title: "Warm Shari",
              body: "Koshihikari rice held at body temperature for tender balance.",
            },
            {
              title: "Binchotan Flame",
              body: "White oak charcoal searing imparts clean aromatic depth.",
            },
            {
              title: "Hanami Spirit",
              body: "Sakura & yuzu botanicals celebrating fleeting seasons.",
            },
          ].map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-2xl border border-[#E9DFD5] bg-white p-4"
            >
              <p className="font-display text-base font-bold text-[#B52C27]">
                {pillar.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#24211F]/72">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-7 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[#24211F]/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenReserve();
            }}
            className="rounded-full bg-[#B52C27] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#96221E]"
          >
            Reserve Your Evening
          </button>
        </div>
      </div>
    </dialog>
  );
}
