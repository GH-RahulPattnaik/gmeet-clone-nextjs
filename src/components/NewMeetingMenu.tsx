// src/components/NewMeetingMenu.tsx
"use client";

import { useRef, useEffect } from "react";

interface Props { onClose: () => void; }

const OPTIONS = [
  { icon: "link",           label: "Create a meeting for later"  },
  { icon: "add_box",        label: "Start an instant meeting"    },
  { icon: "calendar_today", label: "Schedule in Google Calendar" },
] as const;

export default function NewMeetingMenu({ onClose }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [onClose]);

  return (
    <div
      ref={ref}
      className="absolute top-full left-0 mt-2 w-64 rounded-2xl z-50 py-2 border"
      style={{
        background: "var(--bg-card)",
        borderColor: "var(--border)",
        boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
        fontFamily: "'Google Sans', Roboto, sans-serif",
      }}
    >
      {OPTIONS.map(({ icon, label }) => (
        <button
          key={label}
          onClick={onClose}
          className="flex items-center gap-3 w-full px-4 py-3 text-left transition-colors"
          style={{ color: "var(--text-primary)" }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "var(--hover-bg)")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
        >
          <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
            style={{ background: "var(--sidebar-active-bg)" }}>
            <span className="material-symbols-outlined"
              style={{ fontSize: "18px", color: "var(--sidebar-active-text)" }}>{icon}</span>
          </div>
          <span className="text-sm">{label}</span>
        </button>
      ))}
    </div>
  );
}
