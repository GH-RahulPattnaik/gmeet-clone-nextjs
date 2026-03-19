// src/components/Sidebar.tsx
"use client";

interface Props {
  active: string;
  onChange: (tab: string) => void;
}

const NAV_ITEMS = [
  { icon: "calendar_today", label: "Meetings" },
  { icon: "videocam",       label: "Calls"    },
] as const;

export default function Sidebar({ active, onChange }: Props) {
  return (
    <aside
      className="hidden md:flex flex-col w-[72px] xl:w-[260px] shrink-0 pt-4 transition-colors duration-200"
      style={{ background: "var(--bg)", fontFamily: "'Google Sans', Roboto, sans-serif" }}
    >
      {NAV_ITEMS.map(({ icon, label }) => {
        const isActive = active === label;
        return (
          <button
            key={label}
            onClick={() => onChange(label)}
            aria-current={isActive ? "page" : undefined}
            className="flex items-center gap-4 mx-2 px-4 py-3 rounded-full text-sm font-medium transition-all duration-150"
            style={{
              width: "calc(100% - 16px)",
              background: isActive ? "var(--sidebar-active-bg)" : "transparent",
              color: isActive ? "var(--sidebar-active-text)" : "var(--text-primary)",
            }}
            onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.background = "var(--hover-bg)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = isActive ? "var(--sidebar-active-bg)" : "transparent"; }}
          >
            <span
              className="material-symbols-outlined shrink-0"
              style={{ fontSize: "22px", color: isActive ? "var(--sidebar-active-text)" : "var(--text-secondary)" }}
            >
              {icon}
            </span>
            <span className="hidden xl:block">{label}</span>
          </button>
        );
      })}
    </aside>
  );
}
