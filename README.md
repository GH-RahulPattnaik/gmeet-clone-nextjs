# Rahul Meet 🎥

A Google Meet-inspired video calling UI — rebranded as **Rahul Meet**.  
Built with **Next.js 14 · TypeScript · Tailwind CSS v3**.

## 🚀 Quick Start

```bash
npm install
npm run dev
# Open http://localhost:3000
```

## ☁️ Deploy to Vercel

1. Push this folder to a **new GitHub repo** (make sure `package.json` is at the root!)
2. Go to [vercel.com](https://vercel.com) → Add New Project → Import repo
3. Leave all settings as default → Deploy ✅

## 📁 Structure

```
rahul-meet/
├── src/
│   ├── app/
│   │   ├── layout.tsx        ← Root layout + fonts
│   │   ├── page.tsx          ← Main page (tab + theme state)
│   │   └── globals.css       ← Tailwind + CSS variables
│   └── components/
│       ├── Navbar.tsx         ← Top bar with live clock & theme toggle
│       ├── Sidebar.tsx        ← Meetings / Calls nav
│       ├── MeetingsPage.tsx   ← Hero + CTA + Slider
│       ├── CallsPage.tsx      ← Search + History
│       ├── NewMeetingMenu.tsx ← Dropdown menu
│       └── Slider.tsx         ← Auto-carousel with SVG illustrations
├── package.json              ← ⚠️ MUST be at repo root for Vercel
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── postcss.config.js
```

## 🌗 Dark Mode

- Click the **☀️ / 🌙 button** in the navbar to toggle
- Preference saved to `localStorage`
- Auto-detects system preference on first visit
- No flash on page reload (inline script in layout)
