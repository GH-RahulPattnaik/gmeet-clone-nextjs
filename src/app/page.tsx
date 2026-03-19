// src/app/page.tsx
"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import MeetingsPage from "@/components/MeetingsPage";
import CallsPage from "@/components/CallsPage";

type Tab = "Meetings" | "Calls";

export default function Page() {
  const [tab, setTab]   = useState<Tab>("Meetings");
  const [dark, setDark] = useState(false);

  // Read saved or system preference on first load
  useEffect(() => {
    const saved = localStorage.getItem("rahul-theme");
    if (saved === "dark" || (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      setDark(true);
    }
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("rahul-theme", next ? "dark" : "light");
  };

  return (
    <div className="flex flex-col min-h-screen" style={{ background: "var(--bg)" }}>
      <Navbar dark={dark} onToggleTheme={toggleTheme} />
      <div className="flex flex-1">
        <Sidebar active={tab} onChange={(t) => setTab(t as Tab)} />
        <main className="flex-1 overflow-auto">
          {tab === "Meetings" ? <MeetingsPage /> : <CallsPage />}
        </main>
      </div>
    </div>
  );
}
