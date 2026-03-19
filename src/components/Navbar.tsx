// src/components/Navbar.tsx
"use client";

import { useEffect, useState } from "react";

interface Props {
  dark: boolean;
  onToggleTheme: () => void;
}

export default function Navbar({ dark, onToggleTheme }: Props) {
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true }));
      setDate(now.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }));
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  const NAV_ICONS = [
    { icon: "help",     label: "Help"         },
    { icon: "feedback", label: "Send feedback" },
    { icon: "settings", label: "Settings"      },
    { icon: "apps",     label: "Apps"          },
  ] as const;

  return (
    <nav
      className="flex items-center justify-between h-16 px-3 sticky top-0 z-50 border-b transition-colors duration-200"
      style={{
        background: "var(--bg)",
        borderColor: "var(--border)",
        fontFamily: "'Google Sans', Roboto, sans-serif",
      }}
    >
      {/* ── Left: Hamburger + Wordmark ── */}
      <div className="flex items-center gap-1">
        <button
          aria-label="Main menu"
          className="w-10 h-10 rounded-full flex items-center justify-center transition-colors"
          style={{ color: "var(--text-secondary)" }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "var(--hover-bg)")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
        >
          <span className="material-symbols-outlined" style={{ fontSize: "22px" }}>menu</span>
        </button>

        <a href="#" className="flex items-center gap-2 select-none ml-1" style={{ textDecoration: "none" }}>
          {/* Custom gradient icon */}
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: "linear-gradient(135deg,#4285f4 0%,#34a853 50%,#fbbc05 100%)" }}
          >
            <span className="material-symbols-outlined text-white" style={{ fontSize: "17px" }}>videocam</span>
          </div>

          {/* Rahul Meet wordmark */}
          <span className="flex items-baseline" style={{ fontSize: "1.22rem", fontWeight: 500, lineHeight: 1 }}>
            <span style={{ color: "#4285f4" }}>R</span>
            <span style={{ color: "#ea4335" }}>a</span>
            <span style={{ color: "#fbbc05" }}>h</span>
            <span style={{ color: "#4285f4" }}>u</span>
            <span style={{ color: "#34a853" }}>l</span>
            <span style={{
              marginLeft: "6px",
              fontWeight: 400,
              color: "var(--text-primary)",
              textDecoration: "underline",
              textDecorationColor: "var(--text-primary)",
              textDecorationThickness: "1.5px",
              textUnderlineOffset: "3px",
            }}>
              Meet
            </span>
          </span>
        </a>
      </div>

      {/* ── Right: Clock + Icons + Theme toggle + Avatar ── */}
      <div className="flex items-center gap-0.5">

        {/* Live clock — desktop only */}
        <div
          className="hidden md:flex items-center gap-1 text-sm mr-2 select-none"
          style={{ color: "var(--text-secondary)" }}
        >
          <span>{time}</span>
          <span style={{ color: "var(--text-muted)", margin: "0 2px" }}>•</span>
          <span>{date}</span>
        </div>

        {/* Nav icon buttons — key on the element directly, NOT spread */}
        {NAV_ICONS.map(({ icon, label }) => (
          <button
            key={icon}
            aria-label={label}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-colors"
            style={{ color: "var(--text-secondary)" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "var(--hover-bg)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
          >
            <span className="material-symbols-outlined" style={{ fontSize: "22px" }}>{icon}</span>
          </button>
        ))}

        {/* Theme toggle ☀️ / 🌙 */}
        <button
          aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          onClick={onToggleTheme}
          className="w-10 h-10 rounded-full flex items-center justify-center transition-colors"
          style={{ color: "var(--text-secondary)" }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "var(--hover-bg)")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
        >
          <span className="material-symbols-outlined" style={{ fontSize: "22px" }}>
            {dark ? "light_mode" : "dark_mode"}
          </span>
        </button>

        {/* Avatar */}
        <button
          aria-label="Account"
          className="w-9 h-9 rounded-full ml-1 flex items-center justify-center text-white text-sm font-semibold select-none shrink-0"
          style={{ background: "linear-gradient(135deg,#4285f4,#34a853)" }}
        >
          R
        </button>
      </div>
    </nav>
  );
}