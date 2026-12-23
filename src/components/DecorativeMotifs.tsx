"use client";

import { motion, useReducedMotion } from "framer-motion";

export function KoraLogo({
  variant = "dark",
  showSubtitle = false,
  className = "",
}: {
  variant?: "dark" | "light" | "crimson";
  showSubtitle?: boolean;
  className?: string;
}) {
  const textColor =
    variant === "light"
      ? "text-[#F8F5EF]"
      : variant === "crimson"
      ? "text-[#B52C27]"
      : "text-[#24211F]";
  const subColor =
    variant === "light" ? "text-[#E9B9B8]" : "text-[#C98D91]";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="18" cy="18" r="16" stroke="#B52C27" strokeWidth="1.5" />
        <circle cx="18" cy="18" r="9" fill="#B52C27" fillOpacity="0.14" />
        <path
          d="M18 7C19.6 10.2 21.8 12.4 25 14C21.8 15.6 19.6 17.8 18 21C16.4 17.8 14.2 15.6 11 14C14.2 12.4 16.4 10.2 18 7Z"
          fill="#B52C27"
        />
        <circle cx="18" cy="25.5" r="1.7" fill="#B52C27" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-xl md:text-2xl font-bold tracking-[0.22em] ${textColor}`}
        >
          KŌRA
        </span>
        {showSubtitle && (
          <span
            className={`text-[9px] font-semibold uppercase tracking-[0.34em] mt-1 ${subColor}`}
          >
            Japanese Kitchen
          </span>
        )}
      </span>
    </span>
  );
}

const PETALS = [
  { id: 1, left: "8%", delay: 0, duration: 14, size: 16, drift: 45 },
  { id: 2, left: "22%", delay: 2.5, duration: 17, size: 12, drift: -35 },
  { id: 3, left: "41%", delay: 1.2, duration: 15, size: 18, drift: 30 },
  { id: 4, left: "63%", delay: 3.4, duration: 18, size: 14, drift: -45 },
  { id: 5, left: "78%", delay: 0.7, duration: 13, size: 15, drift: 35 },
  { id: 6, left: "91%", delay: 2.1, duration: 16, size: 13, drift: -30 },
];

export function SakuraPetals({
  className = "",
  density = "normal",
}: {
  className?: string;
  density?: "normal" | "rich";
}) {
  const shouldReduceMotion = useReducedMotion();
  const list =
    density === "rich"
      ? [
          ...PETALS,
          { id: 7, left: "15%", delay: 4.1, duration: 12, size: 15, drift: 40 },
          { id: 8, left: "54%", delay: 1.9, duration: 14, size: 13, drift: -25 },
          { id: 9, left: "84%", delay: 3.0, duration: 15, size: 17, drift: 25 },
        ]
      : PETALS;

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {list.map((petal) => (
        <motion.svg
          key={petal.id}
          width={petal.size}
          height={petal.size}
          viewBox="0 0 24 24"
          fill="none"
          style={{ left: petal.left, top: "-8%" }}
          className="absolute opacity-60"
          animate={{
            y: ["0vh", "110vh"],
            x: [0, petal.drift, -petal.drift * 0.5, petal.drift * 0.6],
            rotate: [0, 140, 260, 360],
            opacity: [0, 0.7, 0.65, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <path
            d="M12 2C15.5 6.5 18 11 16.5 16.5C15.4 20.5 12 22 12 22C12 22 8.6 20.5 7.5 16.5C6 11 8.5 6.5 12 2Z"
            fill="#E9B9B8"
          />
          <path
            d="M12 4.5C13.6 8 14.5 11.5 13.8 15.5"
            stroke="#C98D91"
            strokeWidth="0.8"
            strokeLinecap="round"
            opacity="0.55"
          />
        </motion.svg>
      ))}
    </div>
  );
}

export function SumieBotanicalBackdrop({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Left soft sakura branch silhouette */}
      <svg
        viewBox="0 0 420 420"
        fill="none"
        className="absolute -left-12 bottom-10 w-64 md:w-96 opacity-[0.18] text-[#C98D91]"
      >
        <path
          d="M-10 340C65 300 120 265 185 215C240 172 288 152 342 120"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M140 245C135 200 118 165 92 142"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M225 188C252 212 276 232 308 242"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {[
          [92, 142, 18],
          [135, 168, 13],
          [185, 215, 22],
          [245, 162, 16],
          [308, 242, 15],
          [342, 120, 20],
          [285, 136, 12],
        ].map(([cx, cy, r], idx) => (
          <g key={idx}>
            <circle cx={cx} cy={cy} r={r} fill="#E9B9B8" fillOpacity="0.65" />
            <circle cx={cx} cy={cy} r={r * 0.32} fill="#B52C27" fillOpacity="0.45" />
          </g>
        ))}
      </svg>

      {/* Right sumi-e pine & sakura crest */}
      <svg
        viewBox="0 0 420 420"
        fill="none"
        className="absolute -right-10 top-16 w-64 md:w-[420px] opacity-[0.16] text-[#24211F]"
      >
        <path
          d="M425 290C340 250 280 205 225 140C185 92 145 78 96 70"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M265 185C210 198 165 220 130 252"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="100" cy="72" r="22" fill="#E9B9B8" fillOpacity="0.7" />
        <circle cx="164" cy="112" r="14" fill="#E9B9B8" fillOpacity="0.55" />
        <circle cx="132" cy="252" r="18" fill="#C98D91" fillOpacity="0.5" />
        <circle cx="290" cy="145" r="16" fill="#E9B9B8" fillOpacity="0.6" />
        {/* Subtle distant mist hills */}
        <path
          d="M20 390C110 340 205 348 295 388C345 410 385 375 430 355"
          stroke="currentColor"
          strokeWidth="1.4"
          opacity="0.35"
        />
      </svg>
    </div>
  );
}

export function JapaneseLanternSvg({
  className = "",
  glow = true,
}: {
  className?: string;
  glow?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 80 140"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {glow && (
        <ellipse
          cx="40"
          cy="70"
          rx="36"
          ry="48"
          fill="#E9B9B8"
          fillOpacity="0.22"
        />
      )}
      <line x1="40" y1="0" x2="40" y2="24" stroke="#24211F" strokeWidth="1.5" />
      <rect x="27" y="24" width="26" height="6" rx="2" fill="#24211F" />
      <rect
        x="16"
        y="30"
        width="48"
        height="76"
        rx="24"
        fill="#B52C27"
        fillOpacity="0.92"
      />
      <ellipse
        cx="40"
        cy="68"
        rx="24"
        ry="12"
        stroke="#F8F5EF"
        strokeOpacity="0.25"
        strokeWidth="1"
      />
      <ellipse
        cx="40"
        cy="50"
        rx="22"
        ry="10"
        stroke="#F8F5EF"
        strokeOpacity="0.25"
        strokeWidth="1"
      />
      <ellipse
        cx="40"
        cy="86"
        rx="22"
        ry="10"
        stroke="#F8F5EF"
        strokeOpacity="0.25"
        strokeWidth="1"
      />
      <rect x="27" y="106" width="26" height="6" rx="2" fill="#24211F" />
      <line x1="40" y1="112" x2="40" y2="136" stroke="#B52C27" strokeWidth="2" />
    </svg>
  );
}
