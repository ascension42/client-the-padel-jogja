# The Padel Jogja — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a complete premium bilingual (ID/EN) 5-page padel club website for The Padel Jogja (Yogyakarta) with rich motion/react animations, exact brand DA, and Ayo booking integration.

**Architecture:** Next.js 16 App Router (no `src/` dir), Tailwind CSS v4 (CSS-based config via `@theme`), motion/react v12 for animations. Bilingual via React context + `useLang()` hook. All images local in `public/images/`. Pages are `"use client"` components using motion/react.

**Tech Stack:** Next.js 16.2.9, React 19, TypeScript, Tailwind CSS v4, motion/react ^12, next/font/google (Bebas Neue + Barlow Condensed + Space Grotesk), lucide-react

## Global Constraints
- No section subtitle pills above big headings
- No AI-sounding copy — direct, human, sporty Indonesian + English
- No emoji anywhere
- Bilingual ID/EN via `useLang()` — all copy in `COPY` object, never hardcoded inline
- All images from `public/images/` — no external image URLs
- Booking CTA always: `https://ayo.co.id/v/the-padel`
- Exact colors: navy `#0D1B38`, lime `#BEFF00`, pink `#E8127D`, white `#FFFFFF`
- `motion` imported from `motion/react` (not `framer-motion`)
- No `console.log` in production code
- Check `node_modules/next/dist/docs/` before using any Next.js API

---

### Task 1: Project Scaffold + Image Assets

**Files:**
- Create: `client-the-padel-jogja/` (entire project)
- Create: `public/images/` (all renamed photos)
- Create: `AGENTS.md`, `package.json`, `next.config.ts`, `tsconfig.json`, `postcss.config.mjs`, `eslint.config.mjs`

- [ ] **Step 1: Initialize project directory**

```powershell
cd C:\Users\tipha
npx create-next-app@16.2.9 client-the-padel-jogja --typescript --tailwind --eslint --app --no-src-dir --import-alias "@/*" --use-npm
cd client-the-padel-jogja
```

- [ ] **Step 2: Update package.json dependencies to match xteam stack**

Replace `dependencies` section in `package.json`:
```json
{
  "name": "client-the-padel-jogja",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint"
  },
  "dependencies": {
    "lucide-react": "^1.21.0",
    "motion": "^12.42.0",
    "next": "16.2.9",
    "react": "19.2.4",
    "react-dom": "19.2.4"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "eslint": "^9",
    "eslint-config-next": "16.2.9",
    "tailwindcss": "^4",
    "typescript": "^5"
  }
}
```

Then run: `npm install`

- [ ] **Step 3: Create AGENTS.md**

```markdown
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
```

- [ ] **Step 4: Copy and rename images to public/images/**

Run in PowerShell from `C:\Users\tipha\client-the-padel-jogja\`:

```powershell
New-Item -ItemType Directory -Force public\images

$src = "C:\Users\tipha\Documents\The Padel Jogja"
$dst = "C:\Users\tipha\client-the-padel-jogja\public\images"

$map = @{
  "621706970_17861229375587945_4900003008257948552_n.jpg"  = "hero-action-pink.jpg"
  "587623027_17909270280279613_3888510355327428412_n.jpg"  = "hero-sunset-girl.jpg"
  "649073998_17863829103601068_6798043964828775930_n.jpg"  = "court-pink-1.jpg"
  "649246796_17863829136601068_8823587119212379412_n.jpg"  = "court-pink-2.jpg"
  "649234510_17863829085601068_4787337770318216078_n.jpg"  = "court-blue-1.jpg"
  "649553956_17863829094601068_3133155099077508719_n.jpg"  = "court-blue-2.jpg"
  "649215370_17863829112601068_833265231961639243_n.jpg"   = "courts-wide.jpg"
  "622932607_17854066653613971_5128738708906996552_n.webp" = "community-group.webp"
  "706831462_17878281030601068_3447463908921195638_n.jpg"  = "coaching-online.jpg"
  "610186315_17845701930637169_5158738005153532813_n.jpg"  = "player-action-blue.jpg"
  "623543940_17861229399587945_3496910991075536826_n.jpg"  = "player-action-pink.jpg"
  "623469767_17861229387587945_6928473416772485291_n.jpg"  = "player-woman-focus.jpg"
  "716230463_17879891901601068_9021831014331817686_n.jpg"  = "player-girl-1.jpg"
  "716290031_17879891898601068_4752887931502655652_n.jpg"  = "player-girl-2.jpg"
  "717612598_17879891883601068_2327817891494794141_n.jpg"  = "player-girl-3.jpg"
  "719203606_17879891910601068_1066140895685545885_n.jpg"  = "player-girl-4.jpg"
  "718062072_17879891919601068_2618138089825030000_n.jpg"  = "player-girl-5.jpg"
  "683434834_17873226483601068_1923365741991634932_n.jpg"  = "facility-lockers.jpg"
  "674566847_17872240248601068_9120519340704265772_n.jpg"  = "court-pink-cta.jpg"
  "649235760_17864151822601068_5756080327397173588_n.jpg"  = "facility-inside.jpg"
  "655227887_17865693396601068_3626306849922963544_n.jpg"  = "court-blue-overhead.jpg"
  "604129980_17844487185656546_8993329037569914399_n.jpg"  = "player-action-pink2.jpg"
  "649480582_17863829076601068_1547701404395770817_n.jpg"  = "court-blue-net.jpg"
  "601901920_18105967318659001_2671010143782771835_n.jpg"  = "community-players.jpg"
}

foreach ($src_name in $map.Keys) {
  $from = Join-Path $src $src_name
  $to   = Join-Path $dst $map[$src_name]
  if (Test-Path $from) { Copy-Item $from $to }
}
```

- [ ] **Step 5: Handle logo**

Check for a file with "logo" in name:
```powershell
Get-ChildItem "C:\Users\tipha\Documents\The Padel Jogja" | Where-Object { $_.Name -like "*logo*" }
```

If found, copy it:
```powershell
Copy-Item "C:\Users\tipha\Documents\The Padel Jogja\<logo-filename>" "public\images\logo.png"
```

If NOT found, the `Logo` SVG component (created in Task 4) will serve as logo. Skip this step.

- [ ] **Step 6: Verify dev server starts**

```powershell
npm run dev
```
Expected: server running at http://localhost:3000 with default Next.js page. Ctrl+C to stop.

---

### Task 2: Design System + Root Layout

**Files:**
- Modify: `app/globals.css`
- Modify: `app/layout.tsx`
- Modify: `next.config.ts`

- [ ] **Step 1: Write app/globals.css**

```css
@import "tailwindcss";

@theme {
  --color-tp-navy:       #0D1B38;
  --color-tp-navy-light: #1A2D52;
  --color-tp-white:      #FFFFFF;
  --color-tp-lime:       #BEFF00;
  --color-tp-pink:       #E8127D;
  --color-tp-blue-court: #1A4A8C;
  --color-tp-gray:       #F5F5F0;
  --color-tp-muted:      rgba(255,255,255,0.45);

  --font-bebas-neue:       var(--font-bebas-neue);
  --font-barlow-condensed: var(--font-barlow-condensed);
  --font-space-grotesk:    var(--font-space-grotesk);
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  background-color: #0D1B38;
  color: #FFFFFF;
  font-family: var(--font-space-grotesk), sans-serif;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  cursor: none;
}

@media (pointer: coarse) {
  body { cursor: auto; }
}

::-webkit-scrollbar { width: 3px; }
::-webkit-scrollbar-thumb { background-color: #BEFF00; }
::-webkit-scrollbar-track { background-color: #0D1B38; }

::selection {
  background-color: #BEFF00;
  color: #0D1B38;
}

.mask-x {
  -webkit-mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
  mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
}

.text-balance { text-wrap: balance; }
.text-pretty  { text-wrap: pretty;  }
```

- [ ] **Step 2: Write app/layout.tsx**

```tsx
import type { Metadata } from "next";
import { Bebas_Neue, Barlow_Condensed, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import Cursor from "@/components/cursor";
import { LangProvider } from "@/lib/i18n";

const bebasNeue = Bebas_Neue({
  weight: "400",
  variable: "--font-bebas-neue",
  subsets: ["latin"],
});

const barlowCondensed = Barlow_Condensed({
  weight: ["400", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "The Padel Jogja | Lapangan Padel Premium di Yogyakarta",
  description:
    "The Padel Jogja — 4 lapangan padel premium di Yogyakarta. Fasilitas internasional, coaching profesional, komunitas aktif. Booking sekarang.",
  openGraph: {
    title: "The Padel Jogja",
    description: "4 lapangan padel premium di Yogyakarta",
    images: [{ url: "/images/hero-action-pink.jpg" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${bebasNeue.variable} ${barlowCondensed.variable} ${spaceGrotesk.variable}`}
    >
      <body>
        <LangProvider>
          <Cursor />
          <Nav />
          {children}
          <Footer />
        </LangProvider>
      </body>
    </html>
  );
}
```

- [ ] **Step 3: Write next.config.ts**

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {};

export default nextConfig;
```

- [ ] **Step 4: Run dev and verify no errors**

```powershell
npm run dev
```
Expected: compiles without errors. Ctrl+C.

---

### Task 3: Site Constants + i18n

**Files:**
- Create: `lib/site.ts`
- Create: `lib/i18n.tsx`

- [ ] **Step 1: Write lib/site.ts**

```ts
export const AYO_URL = "https://ayo.co.id/v/the-padel";

export const NAV_LINKS = [
  { href: "/",          id: "Beranda",   en: "Home"      },
  { href: "/lapangan",  id: "Lapangan",  en: "Courts"    },
  { href: "/coaching",  id: "Coaching",  en: "Coaching"  },
  { href: "/komunitas", id: "Komunitas", en: "Community" },
  { href: "/kontak",    id: "Kontak",    en: "Contact"   },
] as const;

export const SITE = {
  name:      "The Padel Jogja",
  instagram: "https://www.instagram.com/the.padeljogja/",
  tagline: {
    id: "4 lapangan padel premium di Yogyakarta",
    en: "4 premium padel courts in Yogyakarta",
  },
  address: "Yogyakarta, Indonesia",
  courts: 4,
  priceMin: 150000,
  priceMax: 200000,
} as const;
```

- [ ] **Step 2: Write lib/i18n.tsx**

```tsx
"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";

export type Lang = "id" | "en";

interface LangContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggle: () => void;
}

const LangContext = createContext<LangContextValue | null>(null);

const KEY = "tpj-lang";

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("id");

  useEffect(() => {
    const stored = localStorage.getItem(KEY) as Lang | null;
    if (stored === "id" || stored === "en") {
      setLangState(stored);
      document.documentElement.lang = stored;
    }
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    document.documentElement.lang = next;
    localStorage.setItem(KEY, next);
  }, []);

  const toggle = useCallback(() => {
    setLangState((prev) => {
      const next: Lang = prev === "id" ? "en" : "id";
      document.documentElement.lang = next;
      localStorage.setItem(KEY, next);
      return next;
    });
  }, []);

  return (
    <LangContext.Provider value={{ lang, setLang, toggle }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LangProvider");
  return ctx;
}
```

---

### Task 4: Nav + Footer + Logo

**Files:**
- Create: `components/logo.tsx`
- Create: `components/nav.tsx`
- Create: `components/footer.tsx`

- [ ] **Step 1: Write components/logo.tsx**

This SVG component is the fallback when no logo PNG exists. If `public/images/logo.png` exists (from Task 1 Step 5), the nav/footer can use `<Image>` instead.

```tsx
export default function Logo({
  className = "",
  white = true,
}: {
  className?: string;
  white?: boolean;
}) {
  const c = white ? "#FFFFFF" : "#0D1B38";
  return (
    <svg
      viewBox="0 0 200 65"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="The Padel Jogja"
      fill="none"
    >
      {/* Bird / wings icon */}
      <path
        d="M32 6 C22 6 14 13 12 23 L20 17 L31 29 L32 28 L33 29 L44 17 L52 23 C50 13 42 6 32 6 Z"
        fill={c}
      />
      <rect x="29" y="28" width="6" height="20" rx="3" fill={c} />
      {/* Wordmark */}
      <text
        x="72"
        y="46"
        fontFamily="var(--font-bebas-neue), serif"
        fontSize="38"
        letterSpacing="3"
        fill={c}
      >
        THE PADEL
      </text>
    </svg>
  );
}
```

- [ ] **Step 2: Write components/nav.tsx**

```tsx
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { useLang } from "@/lib/i18n";
import { NAV_LINKS, AYO_URL } from "@/lib/site";
import Logo from "@/components/logo";

function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <div className="inline-flex items-center rounded-full border border-white/20 p-0.5">
      {(["id", "en"] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={
            lang === l
              ? "bg-tp-lime text-tp-navy rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide transition-colors duration-200"
              : "text-white/40 px-3 py-1 text-xs uppercase tracking-wide hover:text-white/70 transition-colors duration-200"
          }
          style={{ fontFamily: "var(--font-barlow-condensed)" }}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export default function Nav() {
  const { lang } = useLang();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const logoEl = (
    <Link href="/" className="flex items-center">
      {/* Use PNG if it exists, else SVG component */}
      <Logo className="h-10 w-auto" white />
    </Link>
  );

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        backgroundColor: scrolled ? "rgba(13,27,56,0.96)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(190,255,0,0.12)" : "1px solid transparent",
      }}
    >
      <div className="mx-auto max-w-7xl px-6 flex items-center justify-between h-[72px]">
        {logoEl}

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="relative text-white/60 hover:text-white transition-colors duration-200 uppercase tracking-widest text-sm pb-1"
                style={{ fontFamily: "var(--font-barlow-condensed)" }}
              >
                {link[lang]}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-tp-lime"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <LangToggle />
          <Link
            href={AYO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-5 py-2 bg-tp-lime text-tp-navy font-bold uppercase tracking-widest text-sm hover:bg-white transition-colors duration-200"
            style={{ fontFamily: "var(--font-barlow-condensed)" }}
          >
            {lang === "id" ? "Booking" : "Book Now"}
          </Link>
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-[5px] focus:outline-none"
          aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
        >
          {[{ from: 0, to: 45, ty: 7 }, { from: 1, to: 0 }, { from: 0, to: -45, ty: -7 }].map(
            (bar, i) => (
              <motion.span
                key={i}
                animate={
                  menuOpen
                    ? i === 1
                      ? { opacity: 0, scaleX: 0 }
                      : { rotate: bar.to, y: bar.ty }
                    : i === 1
                    ? { opacity: 1, scaleX: 1 }
                    : { rotate: 0, y: 0 }
                }
                transition={{ duration: 0.3 }}
                className="block h-[2px] w-6 bg-white origin-center"
              />
            )
          )}
        </button>
      </div>

      {/* Mobile overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-tp-navy/98 backdrop-blur-xl flex flex-col"
          >
            <div className="flex items-center justify-between px-6 h-[72px]">
              <Logo className="h-10 w-auto" white />
              <button
                onClick={() => setMenuOpen(false)}
                className="flex flex-col justify-center items-center w-8 h-8 gap-[5px]"
                aria-label="Tutup menu"
              >
                {[45, 0, -45].map((deg, i) => (
                  <motion.span
                    key={i}
                    animate={i === 1 ? { opacity: 0 } : { rotate: deg, y: i === 0 ? 7 : -7 }}
                    className="block h-[2px] w-6 bg-white origin-center"
                  />
                ))}
              </button>
            </div>
            <nav className="flex flex-col px-6 pt-8 gap-2 flex-1">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.28 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block text-white/80 hover:text-tp-lime transition-colors duration-200 uppercase leading-tight"
                    style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(3rem,10vw,4.5rem)" }}
                  >
                    {link[lang]}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="flex items-center gap-4 px-6 pb-10">
              <LangToggle />
              <Link
                href={AYO_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center px-6 py-3 bg-tp-lime text-tp-navy font-bold uppercase tracking-widest text-sm"
                style={{ fontFamily: "var(--font-barlow-condensed)" }}
              >
                {lang === "id" ? "Booking" : "Book Now"}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
```

- [ ] **Step 3: Write components/footer.tsx**

```tsx
import Link from "next/link";
import Logo from "@/components/logo";
import { NAV_LINKS, SITE, AYO_URL } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-tp-navy border-t-2 border-tp-lime/20">
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Col 1 */}
          <div className="flex flex-col gap-5">
            <Link href="/">
              <Logo className="h-10 w-auto" white />
            </Link>
            <p className="text-white/40 text-sm leading-relaxed max-w-[220px]" style={{ fontFamily: "var(--font-space-grotesk)" }}>
              {SITE.tagline.id}
            </p>
          </div>

          {/* Col 2: Menu */}
          <div>
            <h3 className="text-tp-lime/50 uppercase tracking-[0.2em] text-xs mb-5" style={{ fontFamily: "var(--font-barlow-condensed)" }}>
              Menu
            </h3>
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-white transition-colors duration-200 text-sm uppercase tracking-wider"
                    style={{ fontFamily: "var(--font-barlow-condensed)" }}
                  >
                    {link.id}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact */}
          <div>
            <h3 className="text-tp-lime/50 uppercase tracking-[0.2em] text-xs mb-5" style={{ fontFamily: "var(--font-barlow-condensed)" }}>
              Kontak
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-white/60" style={{ fontFamily: "var(--font-space-grotesk)" }}>
              <li>{SITE.address}</li>
              <li>
                <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-200">
                  @the.padeljogja
                </a>
              </li>
              <li className="pt-1">
                <Link
                  href={AYO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-5 py-2 bg-tp-lime text-tp-navy font-bold uppercase tracking-widest text-xs hover:bg-white transition-colors duration-200"
                  style={{ fontFamily: "var(--font-barlow-condensed)" }}
                >
                  Book Sekarang
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Follow */}
          <div>
            <h3 className="text-tp-lime/50 uppercase tracking-[0.2em] text-xs mb-5" style={{ fontFamily: "var(--font-barlow-condensed)" }}>
              Follow Us
            </h3>
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white/60 hover:text-white transition-colors duration-200 text-sm"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
              </svg>
              @the.padeljogja
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5">
          <p className="text-white/25 text-xs" style={{ fontFamily: "var(--font-space-grotesk)" }}>
            &copy; 2025 The Padel Jogja. All rights reserved.
          </p>
          <p className="text-white/25 uppercase tracking-[0.3em] text-xs" style={{ fontFamily: "var(--font-bebas-neue)" }}>
            See You On Court
          </p>
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 4: Run dev — verify nav and footer render**

```powershell
npm run dev
```
Expected: nav appears at top (transparent), footer at bottom. No TS errors.

---

### Task 5: Animation Primitives

**Files:**
- Create: `components/cursor.tsx`
- Create: `components/marquee.tsx`
- Create: `components/animated-text.tsx`
- Create: `components/section-reveal.tsx`
- Create: `components/parallax-image.tsx`
- Create: `components/counter.tsx`
- Create: `components/court-card.tsx`

- [ ] **Step 1: Write components/cursor.tsx**

```tsx
"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export default function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const scale = useMotionValue(1);

  const springX = useSpring(x, { stiffness: 400, damping: 30 });
  const springY = useSpring(y, { stiffness: 400, damping: 30 });
  const springScale = useSpring(scale, { stiffness: 300, damping: 25 });

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const move = (e: MouseEvent) => {
      x.set(e.clientX - 10);
      y.set(e.clientY - 10);
    };

    const enter = () => scale.set(2.5);
    const leave = () => scale.set(1);

    const addListeners = () => {
      document.querySelectorAll("a, button, [data-cursor-grow]").forEach((el) => {
        el.addEventListener("mouseenter", enter);
        el.addEventListener("mouseleave", leave);
      });
    };

    window.addEventListener("mousemove", move);
    addListeners();
    const obs = new MutationObserver(addListeners);
    obs.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", move);
      obs.disconnect();
    };
  }, [x, y, scale]);

  return (
    <motion.div
      className="fixed top-0 left-0 w-5 h-5 rounded-full bg-tp-lime pointer-events-none z-[9999] mix-blend-difference hidden md:block"
      style={{ x: springX, y: springY, scale: springScale }}
    />
  );
}
```

- [ ] **Step 2: Write components/marquee.tsx**

```tsx
"use client";

import { useRef, useState } from "react";

interface MarqueeProps {
  text: string;
  speed?: number;
  className?: string;
}

export default function Marquee({ text, speed = 30, className = "" }: MarqueeProps) {
  const [reversed, setReversed] = useState(false);
  const repeated = Array(8).fill(text).join(" — ");

  return (
    <div
      className={`overflow-hidden mask-x ${className}`}
      onMouseEnter={() => setReversed(true)}
      onMouseLeave={() => setReversed(false)}
    >
      <div
        className="flex whitespace-nowrap"
        style={{
          animation: `marquee ${speed}s linear infinite ${reversed ? "reverse" : "normal"}`,
        }}
      >
        <span className="pr-8">{repeated}</span>
        <span className="pr-8" aria-hidden>{repeated}</span>
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
```

- [ ] **Step 3: Write components/animated-text.tsx**

```tsx
"use client";

import { motion } from "motion/react";

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  once?: boolean;
  mount?: boolean;
}

export default function AnimatedText({
  text,
  className = "",
  delay = 0,
  stagger = 0.06,
  once = true,
  mount = false,
}: AnimatedTextProps) {
  const words = text.split(" ");

  return (
    <span className={`inline-flex flex-wrap gap-x-[0.25em] ${className}`}>
      {words.map((word, i) =>
        mount ? (
          <span key={i} className="overflow-hidden inline-block">
            <motion.span
              className="inline-block"
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: delay + i * stagger }}
            >
              {word}
            </motion.span>
          </span>
        ) : (
          <span key={i} className="overflow-hidden inline-block">
            <motion.span
              className="inline-block"
              initial={{ y: "110%", opacity: 0 }}
              whileInView={{ y: "0%", opacity: 1 }}
              viewport={{ once, amount: 0 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: delay + i * stagger }}
            >
              {word}
            </motion.span>
          </span>
        )
      )}
    </span>
  );
}
```

- [ ] **Step 4: Write components/section-reveal.tsx**

```tsx
"use client";

import { motion } from "motion/react";

export default function SectionReveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right";
}) {
  const initial =
    direction === "left" ? { opacity: 0, x: -48 }
    : direction === "right" ? { opacity: 0, x: 48 }
    : { opacity: 0, y: 48 };

  const animate =
    direction === "left" || direction === "right"
      ? { opacity: 1, x: 0 }
      : { opacity: 1, y: 0 };

  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView={animate}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </motion.div>
  );
}
```

- [ ] **Step 5: Write components/parallax-image.tsx**

```tsx
"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

export default function ParallaxImage({
  children,
  strength = 0.25,
  className = "",
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength * 100}%`, `${strength * 100}%`]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div className="will-change-transform" style={{ y, scale: 1 + strength * 0.5 }}>
        {children}
      </motion.div>
    </div>
  );
}
```

- [ ] **Step 6: Write components/counter.tsx**

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";

export default function Counter({
  to,
  duration = 1.6,
  className = "",
}: {
  to: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = to / (duration * 60);
    const id = setInterval(() => {
      start += step;
      if (start >= to) {
        setCount(to);
        clearInterval(id);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(id);
  }, [inView, to, duration]);

  return (
    <span ref={ref} className={className}>
      {count}
    </span>
  );
}
```

- [ ] **Step 7: Write components/court-card.tsx**

```tsx
"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

interface CourtCardProps {
  name: string;
  color: string;
  price: string;
  src: string;
  href?: string;
}

export default function CourtCard({ name, color, price, src, href = "/lapangan" }: CourtCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(useTransform(rawY, [-1, 1], [6, -6]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(rawX, [-1, 1], [-6, 6]), { stiffness: 300, damping: 30 });

  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = ref.current!.getBoundingClientRect();
    rawX.set(((e.clientX - rect.left) / rect.width - 0.5) * 2);
    rawY.set(((e.clientY - rect.top) / rect.height - 0.5) * 2);
  }

  function onMouseLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  return (
    <Link href={href} className="block">
      <motion.div
        ref={ref}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 800 }}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
        className="relative aspect-[3/4] overflow-hidden group"
      >
        <Image src={src} alt={name} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-tp-navy/90 via-tp-navy/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
          <span
            className="inline-block px-3 py-1 text-xs font-bold uppercase tracking-widest mb-2"
            style={{ backgroundColor: color, color: "#0D1B38", fontFamily: "var(--font-barlow-condensed)" }}
          >
            {name}
          </span>
          <p className="text-white/70 text-sm" style={{ fontFamily: "var(--font-space-grotesk)" }}>
            {price}
          </p>
        </div>
      </motion.div>
    </Link>
  );
}
```

- [ ] **Step 8: Verify compilation**

```powershell
npm run build
```
Expected: build succeeds (the components are imported by nothing yet, but should compile). Or just run dev: `npm run dev`.

---

### Task 6: Home Page

**Files:**
- Modify: `app/page.tsx`

- [ ] **Step 1: Write app/page.tsx** (complete home page)

```tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useLang } from "@/lib/i18n";
import { AYO_URL, SITE } from "@/lib/site";
import AnimatedText from "@/components/animated-text";
import SectionReveal from "@/components/section-reveal";
import ParallaxImage from "@/components/parallax-image";
import Marquee from "@/components/marquee";
import Counter from "@/components/counter";
import CourtCard from "@/components/court-card";

const COPY = {
  id: {
    location: "Yogyakarta, Indonesia",
    heroLine1: "THE PADEL",
    heroLine2: "JOGJA",
    heroTagline: "4 lapangan, satu komunitas. Temukan padel terbaik Yogyakarta.",
    bookBtn: "Booking Sekarang",
    courtsBtn: "Lihat Lapangan",
    stat1: "Lapangan",
    stat2: "IDR/jam",
    stat3: "Buka",
    stat3val: "Setiap Hari",
    stat4: "Yogyakarta",
    brandHead: "BUKAN SEKADAR LAPANGAN PADEL",
    brandBody1:
      "The Padel Jogja menghadirkan empat lapangan premium standar internasional di jantung Yogyakarta. Dua court pink ikonik dan dua court biru — setiap sesi punya karakternya sendiri.",
    brandBody2:
      "Dari pemula yang baru pegang raket hingga pemain kompetitif yang haus kemenangan, fasilitas kami dirancang untuk mendukung setiap level permainan.",
    courtsHead: "EMPAT LAPANGAN",
    pinkName: "Pink Court",
    blueName: "Blue Court",
    courtPrice: "Rp 150.000 – 200.000 / jam",
    communityHead: "KOMUNITAS YANG HIDUP",
    communityBody:
      "Bergabung dengan ratusan pemain aktif. Ladies session, open turnamen, komunitas padel paling solid di Jogja.",
    communityJoin: "Lihat Komunitas",
    coachHead: "COACHING UNTUK SEMUA LEVEL",
    coachBody:
      "Program coaching private dan grup dengan coach berpengalaman. Dari teknik dasar hingga strategi kompetitif.",
    coachBullets: [
      "Private session fleksibel",
      "Group session komunitas",
      "Trial gratis untuk pemula",
    ],
    coachCta: "Lihat Program",
    ctaHead: "SIAP BERMAIN?",
    ctaBody: "Booking lapangan sekarang dan rasakan pengalaman padel premium Yogyakarta.",
    ctaBtn: "Booking Sekarang",
  },
  en: {
    location: "Yogyakarta, Indonesia",
    heroLine1: "THE PADEL",
    heroLine2: "JOGJA",
    heroTagline: "4 courts, one community. Discover Yogyakarta's finest padel.",
    bookBtn: "Book Now",
    courtsBtn: "View Courts",
    stat1: "Courts",
    stat2: "IDR/hour",
    stat3: "Open",
    stat3val: "Every Day",
    stat4: "Yogyakarta",
    brandHead: "MORE THAN JUST COURTS",
    brandBody1:
      "The Padel Jogja brings four internationally-standard premium courts to the heart of Yogyakarta. Two iconic pink courts and two blue courts — each session has its own character.",
    brandBody2:
      "From beginners picking up a racket for the first time to competitive players chasing victories, our facilities are built to support every level of play.",
    courtsHead: "FOUR COURTS",
    pinkName: "Pink Court",
    blueName: "Blue Court",
    courtPrice: "IDR 150,000 – 200,000 / hour",
    communityHead: "A LIVING COMMUNITY",
    communityBody:
      "Join hundreds of active players. Ladies sessions, open tournaments, the most active padel community in Jogja.",
    communityJoin: "View Community",
    coachHead: "COACHING FOR EVERY LEVEL",
    coachBody:
      "Private and group coaching programs with experienced coaches. From basic technique to competitive strategy.",
    coachBullets: [
      "Flexible private sessions",
      "Community group sessions",
      "Free trial for beginners",
    ],
    coachCta: "View Programs",
    ctaHead: "READY TO PLAY?",
    ctaBody: "Book a court now and experience premium padel in Yogyakarta.",
    ctaBtn: "Book Now",
  },
};

function Hero({ copy }: { copy: (typeof COPY)["id"] }) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <section ref={heroRef} className="relative h-screen min-h-[600px] overflow-hidden flex items-center justify-center">
      <motion.div className="absolute inset-0 will-change-transform" style={{ y: imgY }}>
        <Image
          src="/images/hero-action-pink.jpg"
          alt="The Padel Jogja"
          fill
          className="object-cover object-center"
          priority
          quality={90}
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-tp-navy via-tp-navy/55 to-tp-navy/10" />

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-tp-lime uppercase tracking-[0.5em] text-xs mb-8"
          style={{ fontFamily: "var(--font-barlow-condensed)" }}
        >
          {copy.location}
        </motion.p>

        <h1
          className="text-white leading-none mb-0"
          style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(72px,15vw,172px)" }}
        >
          <AnimatedText text={copy.heroLine1} mount stagger={0.07} delay={0.3} />
        </h1>

        {/* Lime rule */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.65, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="h-[3px] bg-tp-lime mx-auto mb-0 origin-left"
          style={{ width: "clamp(60px,8vw,100px)" }}
        />

        <h1
          className="text-white leading-none mb-6"
          style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(72px,15vw,172px)" }}
        >
          <AnimatedText text={copy.heroLine2} mount stagger={0.1} delay={0.5} />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="text-white/65 text-lg mb-10 max-w-md mx-auto"
          style={{ fontFamily: "var(--font-space-grotesk)" }}
        >
          {copy.heroTagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <Link
            href={AYO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-4 bg-tp-lime text-tp-navy font-bold uppercase tracking-widest text-sm hover:bg-white transition-colors duration-300"
            style={{ fontFamily: "var(--font-barlow-condensed)" }}
          >
            {copy.bookBtn}
          </Link>
          <Link
            href="/lapangan"
            className="inline-flex items-center px-8 py-4 border border-white/35 text-white uppercase tracking-widest text-sm hover:bg-white/10 transition-colors duration-300"
            style={{ fontFamily: "var(--font-barlow-condensed)" }}
          >
            {copy.courtsBtn}
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          className="w-px h-12 bg-gradient-to-b from-tp-lime to-transparent"
        />
      </motion.div>
    </section>
  );
}

function StatsBar({ copy }: { copy: (typeof COPY)["id"] }) {
  return (
    <section className="bg-tp-lime">
      <div className="mx-auto max-w-7xl px-6 py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: SITE.courts, suffix: "", label: copy.stat1 },
            { value: 150, suffix: "k–200k", label: copy.stat2 },
            { value: null, label: copy.stat3, extra: copy.stat3val },
            { value: null, label: copy.stat4 },
          ].map((s, i) => (
            <div key={i} className="flex flex-col items-center gap-0.5">
              {s.value !== null ? (
                <span
                  className="text-tp-navy leading-none"
                  style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(2rem,4vw,3rem)" }}
                >
                  <Counter to={s.value} />
                  {s.suffix}
                </span>
              ) : (
                <span
                  className="text-tp-navy leading-none"
                  style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(1.5rem,3vw,2.25rem)" }}
                >
                  {s.extra ?? ""}
                </span>
              )}
              <span
                className="text-tp-navy/60 uppercase tracking-widest text-xs"
                style={{ fontFamily: "var(--font-barlow-condensed)" }}
              >
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BrandStatement({ copy }: { copy: (typeof COPY)["id"] }) {
  return (
    <section className="py-24 md:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-12 items-center">
        <SectionReveal direction="left" className="relative aspect-[3/4] md:aspect-auto md:h-[600px]">
          <ParallaxImage strength={0.12} className="h-full w-full">
            <Image
              src="/images/hero-sunset-girl.jpg"
              alt="The Padel Jogja"
              fill
              className="object-cover object-center"
            />
          </ParallaxImage>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-tp-navy/30" />
        </SectionReveal>

        <SectionReveal direction="right" delay={0.1}>
          <div className="flex gap-4 items-start">
            <div className="w-1 self-stretch bg-tp-lime shrink-0" />
            <div>
              <h2
                className="text-white leading-none mb-8"
                style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(2.5rem,5vw,4rem)" }}
              >
                <AnimatedText text={copy.brandHead} stagger={0.04} />
              </h2>
              <p className="text-white/60 text-base leading-relaxed mb-5" style={{ fontFamily: "var(--font-space-grotesk)" }}>
                {copy.brandBody1}
              </p>
              <p className="text-white/60 text-base leading-relaxed" style={{ fontFamily: "var(--font-space-grotesk)" }}>
                {copy.brandBody2}
              </p>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

function CourtsPreview({ copy }: { copy: (typeof COPY)["id"] }) {
  const courts = [
    { name: copy.pinkName, color: "#E8127D", src: "/images/court-pink-1.jpg" },
    { name: copy.pinkName, color: "#E8127D", src: "/images/court-pink-2.jpg" },
    { name: copy.blueName, color: "#BEFF00", src: "/images/court-blue-1.jpg" },
    { name: copy.blueName, color: "#1A4A8C", src: "/images/court-blue-2.jpg" },
  ];

  return (
    <section className="py-20 bg-tp-navy-light">
      <div className="mx-auto max-w-7xl px-6">
        <SectionReveal>
          <h2
            className="text-white leading-none mb-12 text-center"
            style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(3rem,7vw,6rem)" }}
          >
            <AnimatedText text={copy.courtsHead} />
          </h2>
        </SectionReveal>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {courts.map((c, i) => (
            <SectionReveal key={i} delay={i * 0.07}>
              <CourtCard {...c} price={copy.courtPrice} />
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CommunityTeaser({ copy }: { copy: (typeof COPY)["id"] }) {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/community-group.webp"
          alt="The Padel Jogja community"
          fill
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-tp-navy/75" />
      </div>
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <SectionReveal>
          <h2
            className="text-white leading-none mb-6"
            style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(2.5rem,6vw,5rem)" }}
          >
            <AnimatedText text={copy.communityHead} />
          </h2>
          <p className="text-white/65 text-lg mb-10 max-w-xl mx-auto" style={{ fontFamily: "var(--font-space-grotesk)" }}>
            {copy.communityBody}
          </p>
          <Link
            href="/komunitas"
            className="inline-flex items-center px-8 py-4 border-2 border-tp-lime text-tp-lime uppercase tracking-widest text-sm hover:bg-tp-lime hover:text-tp-navy transition-colors duration-300"
            style={{ fontFamily: "var(--font-barlow-condensed)" }}
          >
            {copy.communityJoin}
          </Link>
        </SectionReveal>
      </div>
    </section>
  );
}

function CoachingTeaser({ copy }: { copy: (typeof COPY)["id"] }) {
  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-16 items-center">
        <SectionReveal direction="left">
          <h2
            className="text-tp-navy leading-none mb-6"
            style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(2.5rem,5vw,4.5rem)" }}
          >
            <AnimatedText text={copy.coachHead} />
          </h2>
          <p className="text-tp-navy/65 text-base leading-relaxed mb-8" style={{ fontFamily: "var(--font-space-grotesk)" }}>
            {copy.coachBody}
          </p>
          <ul className="flex flex-col gap-3 mb-10">
            {copy.coachBullets.map((b, i) => (
              <li key={i} className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-tp-lime shrink-0" />
                <span className="text-tp-navy/80 text-sm" style={{ fontFamily: "var(--font-space-grotesk)" }}>{b}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/coaching"
            className="inline-flex items-center px-8 py-4 bg-tp-navy text-white uppercase tracking-widest text-sm hover:bg-tp-navy-light transition-colors duration-300"
            style={{ fontFamily: "var(--font-barlow-condensed)" }}
          >
            {copy.coachCta}
          </Link>
        </SectionReveal>

        <SectionReveal direction="right" delay={0.1}>
          <div className="relative aspect-square overflow-hidden">
            <Image src="/images/coaching-online.jpg" alt="Coaching" fill className="object-cover" />
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

function FinalCTA({ copy }: { copy: (typeof COPY)["id"] }) {
  return (
    <section className="relative py-40 overflow-hidden">
      <div className="absolute inset-0">
        <Image src="/images/court-pink-cta.jpg" alt="" fill className="object-cover object-center" />
        <div className="absolute inset-0 bg-tp-navy/65" />
      </div>
      <div className="relative z-10 mx-auto max-w-2xl px-6 text-center">
        <SectionReveal>
          <h2
            className="text-white leading-none mb-6"
            style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(4rem,10vw,8rem)" }}
          >
            <AnimatedText text={copy.ctaHead} />
          </h2>
          <p className="text-white/65 text-lg mb-10" style={{ fontFamily: "var(--font-space-grotesk)" }}>
            {copy.ctaBody}
          </p>
          <Link
            href={AYO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-10 py-5 bg-tp-lime text-tp-navy font-bold uppercase tracking-widest hover:bg-white transition-colors duration-300"
            style={{ fontFamily: "var(--font-barlow-condensed)" }}
          >
            {copy.ctaBtn}
          </Link>
        </SectionReveal>
      </div>
    </section>
  );
}

export default function Home() {
  const { lang } = useLang();
  const copy = COPY[lang];

  return (
    <main>
      <Hero copy={copy} />
      <StatsBar copy={copy} />
      <BrandStatement copy={copy} />
      <Marquee
        text="THE PADEL JOGJA — 4 COURTS — YOGYAKARTA — BOOK NOW"
        className="py-5 bg-tp-navy border-y border-tp-lime/20 text-tp-lime text-2xl uppercase tracking-widest"
        style={{ fontFamily: "var(--font-barlow-condensed)" }}
      />
      <CourtsPreview copy={copy} />
      <CommunityTeaser copy={copy} />
      <CoachingTeaser copy={copy} />
      <FinalCTA copy={copy} />
    </main>
  );
}
```

Note: `Marquee` does not accept a `style` prop — pass className only. Remove the `style` prop from the Marquee call above; font styling goes via a wrapper `div` or add font class to `className`.

Fix: wrap Marquee content in a `<div>` or pass font via className. Update the Marquee call to:
```tsx
<div style={{ fontFamily: "var(--font-barlow-condensed)" }}>
  <Marquee
    text="THE PADEL JOGJA — 4 COURTS — YOGYAKARTA — BOOK NOW"
    className="py-5 bg-tp-navy border-y border-tp-lime/20 text-tp-lime text-2xl uppercase tracking-widest"
  />
</div>
```

- [ ] **Step 2: Run dev and visually verify home page**

```powershell
npm run dev
```

Open http://localhost:3000 and check:
- Hero full-screen with image background and parallax
- Lime stats bar with counter animation
- Brand statement 2-col with image
- Marquee strip scrolling
- 4 court cards with 3D tilt on hover
- Community section with group photo bg
- Coaching teaser on white bg
- Final CTA with pink court bg

- [ ] **Step 3: Fix any TS errors**

Run `npm run build` and fix any TypeScript errors before committing.

- [ ] **Step 4: Commit**

```powershell
git add app/page.tsx
git commit -m "feat: add home page with all sections and animations"
```

---

### Task 7: Lapangan Page

**Files:**
- Create: `app/lapangan/page.tsx`

- [ ] **Step 1: Create directory**

```powershell
New-Item -ItemType Directory -Force app\lapangan
```

- [ ] **Step 2: Write app/lapangan/page.tsx**

```tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { AYO_URL } from "@/lib/site";
import AnimatedText from "@/components/animated-text";
import SectionReveal from "@/components/section-reveal";

const COPY = {
  id: {
    hero: "LAPANGAN KAMI",
    heroSub: "4 lapangan premium standar internasional di Yogyakarta",
    intro: "The Padel Jogja memiliki empat lapangan dengan dua jenis surface berbeda — pink court dengan atmosfer yang ikonik dan blue court yang tenang dan presisi. Semua beratap dan dilengkapi pencahayaan profesional untuk sesi malam hari.",
    pinkTitle: "Pink Court",
    pinkDesc: "Dua lapangan pink ikonik The Padel Jogja. Surface premium dengan grip sempurna, cocok untuk semua level permainan. Tersedia untuk booking regular, private session, dan turnamen.",
    blueTitle: "Blue Court",
    blueDesc: "Dua lapangan blue court dengan suasana berbeda. Surface konsisten dan pencahayaan optimal untuk sesi malam maupun siang hari.",
    facilitiesHead: "FASILITAS",
    facilities: ["Locker room & shower", "Parkir luas", "Pencahayaan LED profesional", "Area duduk penonton", "Pro shop"],
    pricingHead: "TARIF",
    weekday: "Senin – Jumat",
    weekend: "Sabtu – Minggu",
    peak: "Peak hours (16.00 – 21.00)",
    priceWD: "Rp 150.000 / jam",
    priceWE: "Rp 175.000 / jam",
    pricePeak: "Rp 200.000 / jam",
    bookCta: "Booking via Ayo",
    pricingNote: "* Harga per lapangan per jam. Booking minimal 1 jam.",
  },
  en: {
    hero: "OUR COURTS",
    heroSub: "4 premium international-standard courts in Yogyakarta",
    intro: "The Padel Jogja features four courts with two different surfaces — iconic pink courts and calm, precise blue courts. All are covered with professional LED lighting for evening sessions.",
    pinkTitle: "Pink Court",
    pinkDesc: "Two iconic pink courts. Premium surface with perfect grip, suitable for all levels. Available for regular booking, private sessions, and tournaments.",
    blueTitle: "Blue Court",
    blueDesc: "Two blue courts with a distinct atmosphere. Consistent surface and optimal lighting for both day and evening sessions.",
    facilitiesHead: "FACILITIES",
    facilities: ["Locker room & showers", "Ample parking", "Professional LED lighting", "Spectator seating", "Pro shop"],
    pricingHead: "PRICING",
    weekday: "Monday – Friday",
    weekend: "Saturday – Sunday",
    peak: "Peak hours (4:00 PM – 9:00 PM)",
    priceWD: "IDR 150,000 / hour",
    priceWE: "IDR 175,000 / hour",
    pricePeak: "IDR 200,000 / hour",
    bookCta: "Book via Ayo",
    pricingNote: "* Price per court per hour. Minimum 1 hour booking.",
  },
};

export default function LapanganPage() {
  const { lang } = useLang();
  const c = COPY[lang];

  return (
    <main className="pt-[72px]">
      {/* Hero */}
      <section className="relative h-[55vh] min-h-[400px] overflow-hidden flex items-end pb-16">
        <div className="absolute inset-0">
          <Image src="/images/courts-wide.jpg" alt="The Padel Jogja courts" fill className="object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-t from-tp-navy via-tp-navy/50 to-transparent" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 w-full">
          <h1
            className="text-white leading-none"
            style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(3.5rem,9vw,8rem)" }}
          >
            <AnimatedText text={c.hero} mount />
          </h1>
          <p className="text-white/60 mt-3 text-lg" style={{ fontFamily: "var(--font-space-grotesk)" }}>
            {c.heroSub}
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-6">
          <SectionReveal>
            <p className="text-white/65 text-xl leading-relaxed text-center" style={{ fontFamily: "var(--font-space-grotesk)" }}>
              {c.intro}
            </p>
          </SectionReveal>
        </div>
      </section>

      {/* Pink Courts */}
      <section className="py-20 bg-tp-navy-light">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-12 items-center">
          <SectionReveal direction="left">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image src="/images/court-pink-1.jpg" alt="Pink Court" fill className="object-cover" />
              <div className="absolute top-4 left-4">
                <span className="inline-block px-4 py-2 bg-tp-pink text-white text-xs uppercase tracking-widest font-bold" style={{ fontFamily: "var(--font-barlow-condensed)" }}>
                  Pink Court
                </span>
              </div>
            </div>
            <div className="mt-4">
              <Image src="/images/court-pink-2.jpg" alt="Pink Court 2" width={600} height={300} className="w-full object-cover" />
            </div>
          </SectionReveal>
          <SectionReveal direction="right" delay={0.1}>
            <div className="flex gap-4">
              <div className="w-1 self-stretch bg-tp-pink shrink-0" />
              <div>
                <h2 className="text-white leading-none mb-6" style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(2.5rem,5vw,4rem)" }}>
                  <AnimatedText text={c.pinkTitle} />
                </h2>
                <p className="text-white/60 text-base leading-relaxed" style={{ fontFamily: "var(--font-space-grotesk)" }}>
                  {c.pinkDesc}
                </p>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Blue Courts */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-12 items-center">
          <SectionReveal direction="left">
            <div className="flex gap-4">
              <div className="w-1 self-stretch bg-tp-lime shrink-0" />
              <div>
                <h2 className="text-white leading-none mb-6" style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(2.5rem,5vw,4rem)" }}>
                  <AnimatedText text={c.blueTitle} />
                </h2>
                <p className="text-white/60 text-base leading-relaxed" style={{ fontFamily: "var(--font-space-grotesk)" }}>
                  {c.blueDesc}
                </p>
              </div>
            </div>
          </SectionReveal>
          <SectionReveal direction="right" delay={0.1}>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image src="/images/court-blue-1.jpg" alt="Blue Court" fill className="object-cover" />
              <div className="absolute top-4 left-4">
                <span className="inline-block px-4 py-2 bg-tp-lime text-tp-navy text-xs uppercase tracking-widest font-bold" style={{ fontFamily: "var(--font-barlow-condensed)" }}>
                  Blue Court
                </span>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-20 bg-tp-navy-light">
        <div className="mx-auto max-w-7xl px-6">
          <SectionReveal>
            <h2 className="text-white leading-none mb-12 text-center" style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(2.5rem,6vw,5rem)" }}>
              {c.facilitiesHead}
            </h2>
          </SectionReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {c.facilities.map((f, i) => (
              <SectionReveal key={i} delay={i * 0.06}>
                <div className="flex items-center gap-4 p-5 border border-white/10">
                  <span className="w-2 h-2 rounded-full bg-tp-lime shrink-0" />
                  <span className="text-white/70 text-sm" style={{ fontFamily: "var(--font-space-grotesk)" }}>{f}</span>
                </div>
              </SectionReveal>
            ))}
          </div>
          {/* Locker photo */}
          <SectionReveal delay={0.2}>
            <div className="mt-12 relative aspect-video max-w-2xl mx-auto overflow-hidden">
              <Image src="/images/facility-lockers.jpg" alt="Fasilitas locker" fill className="object-cover" />
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6">
          <SectionReveal>
            <h2 className="text-white leading-none mb-12 text-center" style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(2.5rem,6vw,5rem)" }}>
              {c.pricingHead}
            </h2>
          </SectionReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[
              { label: c.weekday, price: c.priceWD, accent: false },
              { label: c.weekend, price: c.priceWE, accent: false },
              { label: c.peak, price: c.pricePeak, accent: true },
            ].map((p, i) => (
              <SectionReveal key={i} delay={i * 0.08}>
                <div className={`p-8 text-center ${p.accent ? "bg-tp-lime" : "border border-white/15"}`}>
                  <p className={`text-sm uppercase tracking-widest mb-4 ${p.accent ? "text-tp-navy" : "text-white/50"}`} style={{ fontFamily: "var(--font-barlow-condensed)" }}>
                    {p.label}
                  </p>
                  <p className={`leading-none ${p.accent ? "text-tp-navy" : "text-white"}`} style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(1.8rem,3vw,2.5rem)" }}>
                    {p.price}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
          <p className="text-white/35 text-xs text-center mb-10" style={{ fontFamily: "var(--font-space-grotesk)" }}>{c.pricingNote}</p>
          <div className="text-center">
            <Link href={AYO_URL} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center px-10 py-5 bg-tp-lime text-tp-navy font-bold uppercase tracking-widest hover:bg-white transition-colors duration-300"
              style={{ fontFamily: "var(--font-barlow-condensed)" }}
            >
              {c.bookCta}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
```

- [ ] **Step 3: Verify page**

Open http://localhost:3000/lapangan — confirm hero, court sections, facilities, pricing render correctly.

- [ ] **Step 4: Commit**

```powershell
git add app/lapangan/page.tsx
git commit -m "feat: add lapangan page with courts and pricing"
```

---

### Task 8: Coaching Page

**Files:**
- Create: `app/coaching/page.tsx`

- [ ] **Step 1: Create directory and write page**

```powershell
New-Item -ItemType Directory -Force app\coaching
```

```tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { AYO_URL } from "@/lib/site";
import AnimatedText from "@/components/animated-text";
import SectionReveal from "@/components/section-reveal";

const COPY = {
  id: {
    hero: "COACHING",
    heroSub: "Program coaching untuk semua level, dari pemula hingga kompetitif",
    intro:
      "Coach kami berpengalaman di level nasional dan siap membantu kamu berkembang dengan metode yang terstruktur dan personal.",
    programs: [
      {
        title: "Private Session",
        duration: "60 menit",
        desc: "Sesi one-on-one dengan coach. Fokus pada teknik spesifik, analisis permainan, dan target personal. Jadwal fleksibel sesuai ketersediaanmu.",
        tag: "Paling Efektif",
      },
      {
        title: "Group Session",
        duration: "90 menit",
        desc: "Sesi grup 4–6 pemain. Belajar bersama, latihan pola permainan, dan bangun chemistry tim. Cocok untuk kamu yang suka belajar sambil bersosialisasi.",
        tag: "Populer",
      },
      {
        title: "Beginner Trial",
        duration: "60 menit",
        desc: "Perkenalan padel untuk pemula. Pengenalan teknik dasar, aturan permainan, dan cara memegang raket. Gratis untuk member baru.",
        tag: "Gratis",
      },
    ],
    steps: ["Hubungi kami via Ayo atau Instagram", "Konsultasi level & jadwal", "Sesi pertama", "Evaluasi & progress"],
    stepsHead: "CARA MULAI",
    bookCta: "Book Coaching",
    gallery: "Dokumentasi Sesi",
  },
  en: {
    hero: "COACHING",
    heroSub: "Coaching programs for every level, from beginner to competitive",
    intro:
      "Our coaches have experience at the national level and are ready to help you grow with structured, personal methods.",
    programs: [
      {
        title: "Private Session",
        duration: "60 minutes",
        desc: "One-on-one session with a coach. Focus on specific techniques, game analysis, and personal goals. Flexible schedule to fit yours.",
        tag: "Most Effective",
      },
      {
        title: "Group Session",
        duration: "90 minutes",
        desc: "Group session of 4–6 players. Learn together, practice game patterns, and build team chemistry. Great if you enjoy learning socially.",
        tag: "Popular",
      },
      {
        title: "Beginner Trial",
        duration: "60 minutes",
        desc: "Introduction to padel for newcomers. Basic technique, game rules, and grip fundamentals. Free for new members.",
        tag: "Free",
      },
    ],
    steps: ["Contact us via Ayo or Instagram", "Consult your level & schedule", "First session", "Evaluation & progress"],
    stepsHead: "HOW TO START",
    bookCta: "Book Coaching",
    gallery: "Session Gallery",
  },
};

export default function CoachingPage() {
  const { lang } = useLang();
  const c = COPY[lang];

  return (
    <main className="pt-[72px]">
      {/* Hero */}
      <section className="relative h-[55vh] min-h-[400px] overflow-hidden flex items-end pb-16">
        <div className="absolute inset-0">
          <Image src="/images/player-action-pink2.jpg" alt="Coaching" fill className="object-cover object-top" />
          <div className="absolute inset-0 bg-gradient-to-t from-tp-navy via-tp-navy/50 to-transparent" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 w-full">
          <h1 className="text-white leading-none" style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(3.5rem,9vw,8rem)" }}>
            <AnimatedText text={c.hero} mount />
          </h1>
          <p className="text-white/60 mt-3 text-lg" style={{ fontFamily: "var(--font-space-grotesk)" }}>{c.heroSub}</p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-6">
          <SectionReveal>
            <p className="text-white/65 text-xl leading-relaxed text-center" style={{ fontFamily: "var(--font-space-grotesk)" }}>{c.intro}</p>
          </SectionReveal>
        </div>
      </section>

      {/* Programs */}
      <section className="py-20 bg-tp-navy-light">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid md:grid-cols-3 gap-6">
            {c.programs.map((p, i) => (
              <SectionReveal key={i} delay={i * 0.1}>
                <div className="relative p-8 border border-white/10 h-full flex flex-col">
                  <span className="inline-block px-3 py-1 bg-tp-lime text-tp-navy text-xs uppercase tracking-widest font-bold mb-6 self-start" style={{ fontFamily: "var(--font-barlow-condensed)" }}>
                    {p.tag}
                  </span>
                  <h3 className="text-white text-2xl mb-1" style={{ fontFamily: "var(--font-bebas-neue)" }}>{p.title}</h3>
                  <p className="text-tp-lime/70 text-xs uppercase tracking-widest mb-5" style={{ fontFamily: "var(--font-barlow-condensed)" }}>{p.duration}</p>
                  <p className="text-white/60 text-sm leading-relaxed flex-1" style={{ fontFamily: "var(--font-space-grotesk)" }}>{p.desc}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* How to start */}
      <section className="py-24">
        <div className="mx-auto max-w-4xl px-6">
          <SectionReveal>
            <h2 className="text-white leading-none mb-16 text-center" style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(2.5rem,6vw,5rem)" }}>
              {c.stepsHead}
            </h2>
          </SectionReveal>
          <div className="flex flex-col md:flex-row gap-0 relative">
            <div className="hidden md:block absolute top-6 left-0 right-0 h-px bg-tp-lime/30" />
            {c.steps.map((step, i) => (
              <SectionReveal key={i} delay={i * 0.1} className="flex-1 flex flex-col items-center text-center px-4 relative">
                <div className="w-12 h-12 rounded-full border-2 border-tp-lime flex items-center justify-center mb-5 bg-tp-navy z-10">
                  <span className="text-tp-lime font-bold text-lg" style={{ fontFamily: "var(--font-bebas-neue)" }}>{i + 1}</span>
                </div>
                <p className="text-white/65 text-sm" style={{ fontFamily: "var(--font-space-grotesk)" }}>{step}</p>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 bg-tp-navy-light">
        <div className="mx-auto max-w-7xl px-6">
          <SectionReveal>
            <h2 className="text-white leading-none mb-10 text-center" style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(2rem,4vw,3.5rem)" }}>
              {c.gallery}
            </h2>
          </SectionReveal>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              "/images/player-action-blue.jpg",
              "/images/player-action-pink.jpg",
              "/images/coaching-online.jpg",
              "/images/player-woman-focus.jpg",
              "/images/facility-inside.jpg",
              "/images/court-blue-net.jpg",
            ].map((src, i) => (
              <SectionReveal key={i} delay={i * 0.07}>
                <div className="relative aspect-square overflow-hidden group">
                  <Image src={src} alt="Coaching session" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-tp-navy/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center">
        <SectionReveal>
          <Link href={AYO_URL} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center px-10 py-5 bg-tp-lime text-tp-navy font-bold uppercase tracking-widest hover:bg-white transition-colors duration-300"
            style={{ fontFamily: "var(--font-barlow-condensed)" }}
          >
            {c.bookCta}
          </Link>
        </SectionReveal>
      </section>
    </main>
  );
}
```

- [ ] **Step 2: Verify and commit**

```powershell
npm run dev
# Check http://localhost:3000/coaching
git add app/coaching/page.tsx
git commit -m "feat: add coaching page"
```

---

### Task 9: Komunitas Page

**Files:**
- Create: `app/komunitas/page.tsx`

- [ ] **Step 1: Create directory and write page**

```powershell
New-Item -ItemType Directory -Force app\komunitas
```

```tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import AnimatedText from "@/components/animated-text";
import SectionReveal from "@/components/section-reveal";

const COPY = {
  id: {
    hero: "KOMUNITAS",
    heroSub: "Pemain aktif, acara rutin, dan semangat padel yang tumbuh setiap hari",
    intro: "The Padel Jogja bukan hanya lapangan — ini adalah rumah bagi pemain padel Yogyakarta. Dari pemula yang baru belajar hingga pemain berpengalaman yang haus kompetisi, semua ada di sini.",
    galleryHead: "MOMEN BERSAMA",
    eventsHead: "PROGRAM REGULER",
    events: [
      { name: "Ladies Session", desc: "Sesi khusus untuk pemain perempuan. Suasana nyaman, kompetitif, dan penuh semangat." },
      { name: "Open Play", desc: "Siapa saja bisa bergabung. Temukan partner bermain baru setiap minggu." },
      { name: "Internal Tournament", desc: "Kompetisi internal bulanan untuk semua level. Hadiah menarik setiap putaran." },
      { name: "Beginner Day", desc: "Hari khusus untuk pemula. Coaching gratis, suasana santai, langsung bermain." },
    ],
    followHead: "IKUTI PERJALANAN KAMI",
    followBody: "Update lapangan, event, dan momen terbaik dari The Padel Jogja.",
    followCta: "Follow @the.padeljogja",
  },
  en: {
    hero: "COMMUNITY",
    heroSub: "Active players, regular events, and a passion for padel that grows every day",
    intro: "The Padel Jogja is more than courts — it is home for Yogyakarta's padel players. From beginners picking up a racket for the first time to experienced players craving competition, everyone belongs here.",
    galleryHead: "MOMENTS TOGETHER",
    eventsHead: "REGULAR PROGRAMS",
    events: [
      { name: "Ladies Session", desc: "Dedicated sessions for female players. A comfortable, competitive, and energetic atmosphere." },
      { name: "Open Play", desc: "Anyone can join. Find new playing partners every week." },
      { name: "Internal Tournament", desc: "Monthly internal competitions for all levels. Exciting prizes each round." },
      { name: "Beginner Day", desc: "A day for newcomers. Free coaching, relaxed atmosphere, and straight into playing." },
    ],
    followHead: "FOLLOW OUR JOURNEY",
    followBody: "Court updates, events, and the best moments from The Padel Jogja.",
    followCta: "Follow @the.padeljogja",
  },
};

const GALLERY = [
  "/images/player-girl-1.jpg",
  "/images/community-group.webp",
  "/images/player-girl-2.jpg",
  "/images/player-girl-3.jpg",
  "/images/player-action-blue.jpg",
  "/images/player-girl-4.jpg",
  "/images/player-girl-5.jpg",
  "/images/community-players.jpg",
  "/images/player-girl-1.jpg",
];

export default function KomunitasPage() {
  const { lang } = useLang();
  const c = COPY[lang];

  return (
    <main className="pt-[72px]">
      {/* Hero */}
      <section className="relative h-[55vh] min-h-[400px] overflow-hidden flex items-end pb-16">
        <div className="absolute inset-0">
          <Image src="/images/community-group.webp" alt="Komunitas The Padel Jogja" fill className="object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-t from-tp-navy via-tp-navy/55 to-tp-navy/20" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 w-full">
          <h1 className="text-white leading-none" style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(3.5rem,9vw,8rem)" }}>
            <AnimatedText text={c.hero} mount />
          </h1>
          <p className="text-white/60 mt-3 text-lg max-w-xl" style={{ fontFamily: "var(--font-space-grotesk)" }}>{c.heroSub}</p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-6">
          <SectionReveal>
            <p className="text-white/65 text-xl leading-relaxed text-center" style={{ fontFamily: "var(--font-space-grotesk)" }}>{c.intro}</p>
          </SectionReveal>
        </div>
      </section>

      {/* Gallery masonry */}
      <section className="py-20 bg-tp-navy-light">
        <div className="mx-auto max-w-7xl px-6">
          <SectionReveal>
            <h2 className="text-white leading-none mb-12 text-center" style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(2.5rem,6vw,5rem)" }}>
              {c.galleryHead}
            </h2>
          </SectionReveal>
          <div className="columns-2 md:columns-3 gap-4 space-y-4">
            {GALLERY.map((src, i) => (
              <SectionReveal key={i} delay={i * 0.05}>
                <div className="relative overflow-hidden break-inside-avoid group">
                  <Image
                    src={src}
                    alt="The Padel Jogja community"
                    width={600}
                    height={i % 3 === 1 ? 700 : 450}
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-tp-navy/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Events */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionReveal>
            <h2 className="text-white leading-none mb-14 text-center" style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(2.5rem,6vw,5rem)" }}>
              {c.eventsHead}
            </h2>
          </SectionReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {c.events.map((ev, i) => (
              <SectionReveal key={i} delay={i * 0.08}>
                <div className="flex gap-6 p-8 border border-white/10 hover:border-tp-lime/40 transition-colors duration-300">
                  <div className="w-12 h-12 rounded-full border-2 border-tp-lime flex items-center justify-center shrink-0">
                    <span className="text-tp-lime font-bold" style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "1.25rem" }}>{i + 1}</span>
                  </div>
                  <div>
                    <h3 className="text-white mb-2" style={{ fontFamily: "var(--font-barlow-condensed)", fontSize: "1.25rem", letterSpacing: "0.05em" }}>{ev.name}</h3>
                    <p className="text-white/55 text-sm leading-relaxed" style={{ fontFamily: "var(--font-space-grotesk)" }}>{ev.desc}</p>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram CTA */}
      <section className="py-24 bg-tp-lime text-center">
        <SectionReveal>
          <h2 className="text-tp-navy leading-none mb-4" style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(2.5rem,5vw,4rem)" }}>
            {c.followHead}
          </h2>
          <p className="text-tp-navy/70 mb-10 text-lg max-w-md mx-auto" style={{ fontFamily: "var(--font-space-grotesk)" }}>{c.followBody}</p>
          <Link
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-tp-navy text-white uppercase tracking-widest text-sm hover:bg-tp-navy-light transition-colors duration-300"
            style={{ fontFamily: "var(--font-barlow-condensed)" }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
            </svg>
            {c.followCta}
          </Link>
        </SectionReveal>
      </section>
    </main>
  );
}
```

- [ ] **Step 2: Verify and commit**

```powershell
git add app/komunitas/page.tsx
git commit -m "feat: add komunitas page with gallery and events"
```

---

### Task 10: Kontak Page

**Files:**
- Create: `app/kontak/page.tsx`

- [ ] **Step 1: Create directory and write page**

```powershell
New-Item -ItemType Directory -Force app\kontak
```

```tsx
"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { AYO_URL, SITE } from "@/lib/site";
import AnimatedText from "@/components/animated-text";
import SectionReveal from "@/components/section-reveal";

const COPY = {
  id: {
    hero: "KONTAK",
    heroSub: "Hubungi kami atau booking lapangan langsung",
    bookHead: "BOOKING LAPANGAN",
    bookBody: "Booking mudah dan cepat melalui platform Ayo. Pilih lapangan, tanggal, dan jam sesukamu.",
    bookCta: "Booking via Ayo",
    infoHead: "INFORMASI",
    address: "Yogyakarta, Indonesia",
    hours: "Setiap hari, 06.00 – 22.00",
    instagram: "Instagram",
    faqHead: "PERTANYAAN UMUM",
    faqs: [
      { q: "Apakah bisa booking on-the-spot?", a: "Bisa, selama lapangan masih tersedia. Namun kami sarankan booking via Ayo untuk menjamin lapangan tersedia." },
      { q: "Berapa lama minimum booking?", a: "Minimum 1 jam per lapangan." },
      { q: "Apakah tersedia rental raket dan bola?", a: "Ya, raket dan bola tersedia untuk disewa. Tanyakan langsung ke staf kami." },
      { q: "Bagaimana cara ikut coaching?", a: "Booking via Ayo dan pilih sesi coaching, atau hubungi kami via Instagram untuk program yang lebih spesifik." },
    ],
  },
  en: {
    hero: "CONTACT",
    heroSub: "Reach out to us or book a court directly",
    bookHead: "BOOK A COURT",
    bookBody: "Easy and fast booking via the Ayo platform. Choose your court, date, and time.",
    bookCta: "Book via Ayo",
    infoHead: "INFORMATION",
    address: "Yogyakarta, Indonesia",
    hours: "Every day, 6:00 AM – 10:00 PM",
    instagram: "Instagram",
    faqHead: "FREQUENTLY ASKED QUESTIONS",
    faqs: [
      { q: "Can I book on the spot?", a: "Yes, as long as a court is available. However, we recommend booking via Ayo to guarantee your court." },
      { q: "What is the minimum booking duration?", a: "Minimum 1 hour per court." },
      { q: "Is racket and ball rental available?", a: "Yes, rackets and balls are available to rent. Ask our staff on-site." },
      { q: "How do I join coaching?", a: "Book via Ayo and select a coaching session, or contact us via Instagram for more specific programs." },
    ],
  },
};

export default function KontakPage() {
  const { lang } = useLang();
  const c = COPY[lang];

  return (
    <main className="pt-[72px]">
      {/* Hero */}
      <section className="py-32 text-center bg-tp-navy-light border-b border-white/5">
        <div className="mx-auto max-w-3xl px-6">
          <h1 className="text-white leading-none mb-4" style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(4rem,10vw,9rem)" }}>
            <AnimatedText text={c.hero} mount />
          </h1>
          <p className="text-white/55 text-lg" style={{ fontFamily: "var(--font-space-grotesk)" }}>{c.heroSub}</p>
        </div>
      </section>

      {/* Main grid */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-16">
          {/* Booking card */}
          <SectionReveal direction="left">
            <div className="p-10 border-2 border-tp-lime">
              <h2 className="text-white leading-none mb-4" style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(2rem,4vw,3rem)" }}>
                {c.bookHead}
              </h2>
              <p className="text-white/60 mb-8 leading-relaxed" style={{ fontFamily: "var(--font-space-grotesk)" }}>{c.bookBody}</p>
              <Link
                href={AYO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-8 py-4 bg-tp-lime text-tp-navy font-bold uppercase tracking-widest text-sm hover:bg-white transition-colors duration-300"
                style={{ fontFamily: "var(--font-barlow-condensed)" }}
              >
                {c.bookCta}
              </Link>
            </div>
          </SectionReveal>

          {/* Contact info */}
          <SectionReveal direction="right" delay={0.1}>
            <h2 className="text-white leading-none mb-8" style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(2rem,4vw,3rem)" }}>
              {c.infoHead}
            </h2>
            <ul className="flex flex-col gap-5">
              {[
                { icon: "📍", label: c.address },
                { icon: "🕐", label: c.hours },
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <span className="text-tp-lime text-xl shrink-0 mt-0.5" aria-hidden>—</span>
                  <span className="text-white/65 text-base" style={{ fontFamily: "var(--font-space-grotesk)" }}>{item.label}</span>
                </li>
              ))}
              <li className="flex items-start gap-4">
                <span className="text-tp-lime text-xl shrink-0 mt-0.5" aria-hidden>—</span>
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/65 hover:text-white transition-colors duration-200 text-base"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}
                >
                  @the.padeljogja
                </a>
              </li>
            </ul>
          </SectionReveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-tp-navy-light">
        <div className="mx-auto max-w-3xl px-6">
          <SectionReveal>
            <h2 className="text-white leading-none mb-12 text-center" style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(2.5rem,5vw,4rem)" }}>
              {c.faqHead}
            </h2>
          </SectionReveal>
          <div className="flex flex-col divide-y divide-white/10">
            {c.faqs.map((faq, i) => (
              <SectionReveal key={i} delay={i * 0.08}>
                <details className="py-6 group">
                  <summary className="flex items-center justify-between cursor-pointer list-none">
                    <span className="text-white font-medium pr-6" style={{ fontFamily: "var(--font-space-grotesk)" }}>{faq.q}</span>
                    <span className="text-tp-lime shrink-0 text-2xl group-open:rotate-45 transition-transform duration-300" style={{ fontFamily: "var(--font-bebas-neue)" }}>+</span>
                  </summary>
                  <p className="mt-4 text-white/55 text-sm leading-relaxed" style={{ fontFamily: "var(--font-space-grotesk)" }}>{faq.a}</p>
                </details>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
```

- [ ] **Step 2: Verify and commit**

```powershell
git add app/kontak/page.tsx
git commit -m "feat: add kontak page with booking CTA and FAQ"
```

---

### Final: Init git + build check

- [ ] **Step 1: Initialize git repo**

```powershell
git init
git add .
git commit -m "feat: initial commit — The Padel Jogja website"
```

- [ ] **Step 2: Full build check**

```powershell
npm run build
```
Expected: `Build complete. No errors.` If TypeScript errors appear, fix them before marking done.

- [ ] **Step 3: Visual full-site check**

```powershell
npm run dev
```

Check each page:
- `/` — Home: hero parallax, lime stats bar, brand statement, marquee, courts, community, coaching, CTA
- `/lapangan` — Courts: hero, pink + blue sections, pricing table
- `/coaching` — Coaching: programs, how-to-start steps, gallery
- `/komunitas` — Community: masonry gallery, events, Instagram CTA
- `/kontak` — Contact: booking card, info, FAQ accordion
- Nav: transparent → solid on scroll, lime booking button, language toggle
- Mobile: hamburger, full overlay, all links work
- Custom cursor on desktop (lime circle)

---

## Execution Notes

**Parallelizable tasks:** Tasks 7–10 (pages) can run simultaneously once Tasks 1–6 are done.

**Logo:** If `public/images/logo.png` exists after Task 1 Step 5, update `components/nav.tsx` and `components/footer.tsx` to use `<Image src="/images/logo.png" ... className="h-10 w-auto filter brightness-0 invert" />` for the white version on dark backgrounds (the CSS filter removes any solid background and forces white).

**Marquee font:** The `<Marquee>` component renders a `<div>` — wrap it in a parent with `style={{ fontFamily: "var(--font-barlow-condensed)" }}` since `Marquee` renders its own internal spans.

**`bg-tp-navy-light`:** Tailwind v4 generates this class from `--color-tp-navy-light: #1A2D52` in `@theme`. If the class does not resolve, use `bg-[#1A2D52]` as a fallback.
