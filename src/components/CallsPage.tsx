// src/components/CallsPage.tsx
"use client";

import { useState } from "react";

export default function CallsPage() {
  const [search, setSearch] = useState("");

  return (
    <div className="flex flex-col items-center w-full min-h-full px-4 py-8"
      style={{ fontFamily: "'Google Sans', Roboto, sans-serif" }}>
      <div className="w-full max-w-2xl flex flex-col gap-6">

        {/* Search bar */}
        <div className="w-full rounded-full flex items-center px-5 py-3.5 gap-3 transition-all"
          style={{ background: "var(--bg-secondary)", boxShadow: "0 1px 3px rgba(0,0,0,0.08)" }}>
          <span className="material-symbols-outlined shrink-0"
            style={{ fontSize: "22px", color: "var(--text-secondary)" }}>search</span>
          <input
            type="text" value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search contacts or dial"
            className="flex-1 bg-transparent text-[0.95rem] outline-none"
            style={{ color: "var(--text-primary)" }}
          />
          {search && (
            <button onClick={() => setSearch("")} aria-label="Clear"
              className="transition-colors" style={{ color: "var(--text-muted)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}>
              <span className="material-symbols-outlined" style={{ fontSize: "20px" }}>close</span>
            </button>
          )}
        </div>

        {/* History */}
        <div>
          <h2 className="text-[0.9rem] font-medium px-1 mb-3"
            style={{ color: "var(--text-secondary)", letterSpacing: "0.01em" }}>
            History
          </h2>
          <div className="flex flex-col items-center justify-center py-20 gap-3 text-center">
            <span className="material-symbols-outlined"
              style={{ fontSize: "52px", color: "var(--input-border)" }}>call</span>
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>No call history yet</p>
          </div>
        </div>

      </div>
    </div>
  );
}
