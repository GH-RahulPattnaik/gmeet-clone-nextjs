// src/components/Slider.tsx
"use client";

import { useState, useEffect, useCallback } from "react";

/* ── SVG Illustrations ───────────────────────────────────── */
function ShareLinkSVG() {
  return (
    <svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <circle cx="120" cy="120" r="116" fill="#dce8fd" />
      <ellipse cx="120" cy="168" rx="72" ry="16" fill="#b3cdf7" />
      <rect x="82" y="160" width="76" height="8" rx="4" fill="#90b5f0" />
      <circle cx="80" cy="108" r="12" fill="#f5a623" />
      <path d="M62 162 Q80 132 98 162" fill="#f5a623" />
      <circle cx="80" cy="90" r="10" fill="#fcd29e" />
      <circle cx="160" cy="108" r="12" fill="#34a853" />
      <path d="M142 162 Q160 132 178 162" fill="#34a853" />
      <circle cx="160" cy="90" r="10" fill="#c68642" />
      <rect x="100" y="116" width="40" height="26" rx="3" fill="#aec6f7" opacity="0.6" />
      <circle cx="120" cy="74" r="22" fill="#1a73e8" />
      <rect x="106" y="68" width="10" height="6" rx="3" fill="white" />
      <rect x="124" y="68" width="10" height="6" rx="3" fill="white" />
      <rect x="113" y="69.5" width="14" height="3" fill="white" />
    </svg>
  );
}

function CalendarSVG() {
  return (
    <svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <circle cx="120" cy="120" r="116" fill="#d9f0e1" />
      <rect x="58" y="68" width="124" height="114" rx="14" fill="white" />
      <rect x="58" y="68" width="124" height="36" rx="14" fill="#1a73e8" />
      <rect x="58" y="90" width="124" height="14" fill="#1a73e8" />
      <rect x="72" y="78" width="52" height="8" rx="4" fill="white" opacity="0.7" />
      <rect x="90" y="60" width="8" height="18" rx="4" fill="#5f6368" />
      <rect x="142" y="60" width="8" height="18" rx="4" fill="#5f6368" />
      {Array.from({ length: 7 }, (_, col) =>
        Array.from({ length: 3 }, (_, row) => (
          <rect key={`${col}-${row}`} x={72 + col * 15} y={118 + row * 18}
            width="11" height="11" rx="2"
            fill={col === 3 && row === 1 ? "#1a73e8" : "#e8eaed"} />
        ))
      )}
      <circle cx="164" cy="84" r="18" fill="#fbbc04" opacity="0.9" />
      <circle cx="164" cy="84" r="14" fill="white" />
      <line x1="164" y1="84" x2="164" y2="75" stroke="#5f6368" strokeWidth="2" strokeLinecap="round" />
      <line x1="164" y1="84" x2="171" y2="84" stroke="#5f6368" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function ShieldSVG() {
  return (
    <svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <circle cx="120" cy="120" r="116" fill="#fde8e6" />
      <path d="M120 55 L168 76 L168 118 Q168 152 120 172 Q72 152 72 118 L72 76Z" fill="#34a853" opacity="0.12" />
      <path d="M120 62 L163 81 L163 118 Q163 149 120 167 Q77 149 77 118 L77 81Z" fill="#34a853" opacity="0.3" />
      <path d="M120 70 L157 87 L157 118 Q157 145 120 162 Q83 145 83 118 L83 87Z" fill="#34a853" />
      <path d="M101 118 L113 130 L140 102" stroke="white" strokeWidth="5.5"
        strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="78"  cy="168" r="18" fill="#fbbc04" opacity="0.55" />
      <circle cx="162" cy="168" r="18" fill="#4285f4" opacity="0.55" />
    </svg>
  );
}

/* ── Slide data ──────────────────────────────────────────── */
const SLIDES = [
  {
    visual: <ShareLinkSVG />,
    title: "Get a link you can share",
    body: (<>Click <strong>New meeting</strong> to get a link you can send to people you want to meet with</>),
  },
  {
    visual: <CalendarSVG />,
    title: "Plan ahead",
    body: (<>Click <strong>New meeting</strong> to schedule meetings and send calendar invites to participants</>),
  },
  {
    visual: <ShieldSVG />,
    title: "Your meeting is safe",
    body: "No one can join a meeting unless invited or admitted by the host",
  },
];

/* ── Component ───────────────────────────────────────────── */
export default function Slider() {
  const [index, setIndex] = useState(0);
  const [rev,   setRev]   = useState(0);

  const goTo = useCallback((i: number) => { setIndex(i); setRev((r) => r + 1); }, []);
  const next = useCallback(() => goTo((index + 1) % SLIDES.length), [index, goTo]);
  const prev = useCallback(() => goTo((index - 1 + SLIDES.length) % SLIDES.length), [index, goTo]);

  useEffect(() => { const id = setInterval(next, 5000); return () => clearInterval(id); }, [next]);

  const slide = SLIDES[index];

  const arrowBtn = (label: string, onClick: () => void, icon: string) => (
    <button
      onClick={onClick}
      aria-label={label}
      className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors border"
      style={{ background: "var(--bg-card)", borderColor: "var(--border)", color: "var(--text-secondary)", boxShadow: "0 1px 4px rgba(0,0,0,0.1)" }}
      onMouseEnter={(e) => (e.currentTarget.style.background = "var(--hover-bg)")}
      onMouseLeave={(e) => (e.currentTarget.style.background = "var(--bg-card)")}
    >
      <span className="material-symbols-outlined" style={{ fontSize: "20px" }}>{icon}</span>
    </button>
  );

  return (
    <div className="flex flex-col items-center w-full max-w-lg mx-auto px-4 pb-8"
      style={{ fontFamily: "'Google Sans', Roboto, sans-serif" }}>

      {/* Illustration row */}
      <div className="flex items-center justify-center gap-4 sm:gap-6 w-full mt-6">
        {arrowBtn("Previous slide", prev, "chevron_left")}
        <div key={rev} className="rounded-full overflow-hidden"
          style={{ width: "clamp(180px,34vw,280px)", height: "clamp(180px,34vw,280px)", animation: "rmFadeUp 0.35s ease both" }}>
          {slide.visual}
        </div>
        {arrowBtn("Next slide", next, "chevron_right")}
      </div>

      {/* Caption */}
      <div key={`c-${rev}`} className="text-center mt-7 px-2 min-h-[72px]"
        style={{ animation: "rmFadeUp 0.4s ease both" }}>
        <h3 className="text-[1.2rem] font-normal mb-2" style={{ color: "var(--text-primary)" }}>
          {slide.title}
        </h3>
        <p className="text-sm leading-relaxed max-w-xs mx-auto" style={{ color: "var(--text-secondary)" }}>
          {slide.body}
        </p>
      </div>

      {/* Dots */}
      <div className="flex items-center gap-2 mt-5">
        {SLIDES.map((_, i) => (
          <button key={i} onClick={() => goTo(i)} aria-label={`Slide ${i + 1}`}
            className="rounded-full transition-all duration-300"
            style={{ width: i === index ? "16px" : "8px", height: "8px",
              background: i === index ? "#1a73e8" : "var(--input-border)" }} />
        ))}
      </div>
    </div>
  );
}
