// src/components/MeetingsPage.tsx
"use client";

import { useState } from "react";
import Slider from "@/components/Slider";
import NewMeetingMenu from "@/components/NewMeetingMenu";

export default function MeetingsPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [code, setCode]         = useState("");

  const handleJoin = () => { if (code.trim()) alert(`Joining: ${code.trim()}`); };

  return (
    <div className="flex flex-col items-center w-full min-h-full"
      style={{ fontFamily: "'Google Sans', Roboto, sans-serif" }}>

      {/* ── Hero ───────────────────────────────────────────── */}
      <section className="flex flex-col items-center text-center px-6 pt-10 sm:pt-16 w-full max-w-2xl">

        <h1 className="font-normal leading-[1.15]"
          style={{ fontSize: "clamp(2rem,6vw,3rem)", color: "var(--text-primary)" }}>
          Video calls and meetings<br />for everyone
        </h1>

        <p className="mt-4 leading-relaxed max-w-sm"
          style={{ fontSize: "clamp(0.9rem,2vw,1.05rem)", color: "var(--text-secondary)" }}>
          Connect, collaborate, and celebrate<br className="hidden sm:block" />
          from anywhere with Rahul Meet
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8 w-full max-w-xs sm:max-w-none">

          {/* New Meeting button */}
          <div className="relative w-full sm:w-auto">
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 text-white text-[0.95rem] font-medium rounded-full shadow-sm transition-colors"
              style={{ background: "#1a73e8" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#1765cc")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#1a73e8")}
            >
              <span className="material-symbols-outlined" style={{ fontSize: "20px" }}>videocam</span>
              New meeting
            </button>
            {menuOpen && <NewMeetingMenu onClose={() => setMenuOpen(false)} />}
          </div>

          {/* Code / Link input */}
          <div className="flex items-center w-full sm:w-auto rounded-full overflow-hidden transition-all border"
            style={{ background: "var(--bg)", borderColor: "var(--input-border)" }}>
            <span className="material-symbols-outlined ml-4 shrink-0"
              style={{ fontSize: "20px", color: "var(--text-muted)" }}>keyboard</span>
            <input
              type="text" value={code}
              onChange={(e) => setCode(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleJoin()}
              placeholder="Enter a code or link"
              className="flex-1 px-3 py-3 text-sm bg-transparent outline-none min-w-0"
              style={{ color: "var(--text-primary)" }}
            />
            <button
              onClick={handleJoin} disabled={!code.trim()}
              className="px-4 py-3 text-sm font-medium whitespace-nowrap pr-5 transition-colors"
              style={{ color: code.trim() ? "#1a73e8" : "var(--text-muted)" }}
            >Join</button>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-10 w-full max-w-xl border-t" style={{ borderColor: "var(--divider)" }} />
      </section>

      {/* ── Carousel ───────────────────────────────────────── */}
      <section className="w-full flex flex-col items-center mt-2 flex-1">
        <Slider />
      </section>

      {/* ── Footer ─────────────────────────────────────────── */}
      <footer className="w-full py-5 text-center text-sm" style={{ color: "var(--text-secondary)" }}>
        <a href="#" className="underline hover:opacity-80 mr-1" style={{ color: "#1a73e8" }}>
          Learn more
        </a>
        about Rahul Meet
      </footer>
    </div>
  );
}
