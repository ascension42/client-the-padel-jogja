# The Padel Jogja — Design Spec

**Date:** 2026-06-26  
**Client:** The Padel Jogja  
**Instagram:** @the.padeljogja  
**Booking:** https://ayo.co.id/v/the-padel  
**Location:** Yogyakarta, Indonesia  
**Stack:** Next.js (App Router), Framer Motion (motion/react), Tailwind CSS, bilingual ID/EN

---

## Brand Identity

### Colors (exact, extracted from Instagram)
- `--navy: #0D1B38` — primary background, navbar, footer
- `--navy-light: #1A2D52` — secondary dark backgrounds
- `--white: #FFFFFF` — primary text on dark backgrounds
- `--lime: #BEFF00` — signature accent (speech bubbles on Instagram), CTAs
- `--pink: #E8127D` — pink court color, accent hover states
- `--blue-court: #1A4A8C` — blue court color
- `--gray-light: #F5F5F0` — light section backgrounds

### Typography (exact)
- Display / Hero: **Bebas Neue** (400) — all-caps, ultra-condensed impact
- Headings / Sub: **Barlow Condensed** (700, 800) — uppercase statements
- Body / UI: **Space Grotesk** (400, 500, 600) — readability

### Logo
- File: `672114908_1080613338466123_7943557479799360665_n.png`
- Bird/wings Y-shape icon + "THE PADEL" wordmark, dark navy + white
- Background to remove (transparent PNG) for use on all backgrounds
- Used in: navbar, footer, favicon, hero watermark

### Tone
Urban-sporty, energetic, bold, inclusive. Short impactful statements. No fluff, no AI-speak. Bilingual ID/EN toggle.

---

## Pages

### 1. Beranda / Home (`/`)

**Navbar** (sticky, blur backdrop)
- Transparent on top → navy solid on scroll
- Logo left, links center (Lapangan / Coaching / Komunitas / Kontak), booking CTA right
- Lime "Booking" button, hover: scale + glow
- Language toggle (ID | EN)
- Mobile: hamburger with full-screen navy overlay

**Hero** — Full screen
- Background image: action shot, man hitting backhand on pink court (`621706970` or sunset girl `587623027`)
- Dark overlay gradient (navy 60% from bottom)
- Animated title entrance: `THE PADEL` (line 1) + `JOGJA` (line 2) in Bebas Neue massive (clamp 80px–160px). Letters drop from top with stagger.
- Thin lime horizontal rule between the two lines
- Body copy in Barlow Condensed
- Two CTA buttons: "Booking Sekarang" (lime fill) + "Lihat Lapangan" (white outline)
- Parallax: image moves slower than scroll at 0.4x
- Scroll indicator: animated lime arrow bouncing

**Stats Bar** — Dark navy band
- 4 items: `4 Courts` · `150k – 200k IDR/jam` · `Yogyakarta` · `Buka Setiap Hari`
- Counter animation (0 → value) on scroll enter
- Lime dividers between items

**Brand Statement** — 2-col split
- Left: photo of sunset girl on pink court (`587623027`) with slight parallax
- Right: 3 lines Bebas Neue statement + body Space Grotesk 2 paragraphs
- Lime vertical bar left of text block
- Reveal animation: text slides in from right

**Marquee Strip** — Infinite scroll loop
- Text: `THE PADEL JOGJA — 4 COURTS — YOGYAKARTA — BOOK NOW — ` repeated
- Lime text on navy background, Barlow Condensed 700 uppercase
- Reverses direction on hover

**Courts Preview** — 4 cards grid (2×2 mobile stacked)
- Court 1 & 2: Pink (`649073998`, `649480582`) — "Pink Court"
- Court 3 & 4: Blue (`649234510`, `649553956`) — "Blue Court"
- Card hover: 3D tilt (5deg) + scale 1.03 + overlay with court name + price badge
- CTA: "Lihat Semua" → `/lapangan`

**Community Teaser** — Full-bleed dark section
- Background: group photo on blue court at night (`622932607`)
- Bold headline + number stat animated
- CTA → `/komunitas`

**Coaching Teaser** — Light gray section
- Split: text left, image right (coaching online photo `706831462`)
- 3 bullet points with lime check icons
- CTA → `/coaching`

**Final CTA** — Full-bleed pink court (`649246796`)
- Overlay navy 50%
- Bebas Neue: "READY TO PLAY?"
- Subtext in Barlow Condensed
- Lime button → Ayo booking URL

**Footer**
- Navy deep background
- Logo + tagline
- 3 columns: Navigation / Contact / Follow Us (Instagram link)
- Copyright line
- Subtle lime top border

---

### 2. Lapangan / Courts (`/lapangan`)

**Hero** — Half-height
- Background: blue court wide shot (`649215370`)
- Title: "LAPANGAN KAMI" in Bebas Neue

**Courts Detail** — 2 sections (Pink / Blue)
- Full-width image + specs beside it
- Each court: Name, surface color, capacity, pricing table
- Pricing cards: 150k (weekday) / 200k (weekend/peak) per hour

**Pricing Table**
- Clean cards with lime accent headers
- Link to Ayo booking

**Facilities Strip** — Horizontal scroll on mobile
- Icons: Locker (`683434834` background) / Parking / Shower / WiFi / Pro Shop
- Illustrated with facility photos

---

### 3. Coaching (`/coaching`)

**Hero** — Half-height
- Background: action on pink court (`604129980` or `623543940`)
- Title: "COACHING"

**Program Cards** — 3 cards
- Private Session
- Group Session  
- Beginner Trial

**Coach Profiles** (placeholder — no coach headshots in provided photos)
- 2 coach cards with lime border

**Timeline** — Horizontal animated timeline
- Steps: Book → Consultation → First Session → Progress

---

### 4. Komunitas / Community (`/komunitas`)

**Hero** — Half-height
- Background: group photo (`622932607`)
- Title: "KOMUNITAS"

**Gallery Grid** — Masonry layout
- Mix of: group sessions, ladies sessions, tournament moments
- Images: multiple player shots from the photo library
- Hover: zoom + overlay with caption

**Events Section** — Card list
- Upcoming events placeholder

**Social Wall** — Instagram feed teaser
- Static grid of 6 photos
- "Follow @the.padeljogja" CTA

---

### 5. Kontak / Contact (`/kontak`)

**Hero** — Minimal, navy
- Title: "HUBUNGI KAMI"

**Split layout**
- Left: contact info (address Yogyakarta, phone, Instagram, hours)
- Right: booking redirect card (prominent Ayo CTA)

**Map placeholder** — Embedded Google Maps iframe

---

## Animations

| Animation | Implementation |
|-----------|---------------|
| Hero letter drop | `motion.div` with `initial: y: -100, opacity: 0` stagger per letter |
| Scroll reveal | `SectionReveal` wrapper with `useInView` + `motion.div` |
| Parallax | `useScroll` + `useTransform` on image wrappers |
| Counter stats | `useInView` + RAF counter from 0 to value |
| 3D card tilt | `onMouseMove` → `rotateX/Y` via `useMotionValue` |
| Magnetic CTA | `onMouseMove` → `x/y` offset on hover proximity |
| Custom cursor | Global lime circle, `scale(2.5)` on hoverable elements |
| Marquee | CSS `animation: marquee` infinite + JS reverse-on-hover |
| Page transition | `AnimatePresence` with slide-x + lime flash |
| Text clip reveal | `clipPath: inset(0 100% 0 0)` → `inset(0 0% 0 0)` on scroll |

---

## Photo Assignment

| Photo | Filename | Used In |
|-------|----------|---------|
| Hero home (action pink court) | `621706970` | Home hero background |
| Sunset girl on pink court | `587623027` | Brand statement left |
| Pink court close-up | `649073998` | Courts card 1 |
| Pink court angle | `649480582` | Courts card 2 |
| Blue court | `649234510` | Courts card 3 |
| Blue court 2 | `649553956` | Courts card 4 |
| Group night | `622932607` | Community section + hero |
| Girl series 1 | `716230463` | Community gallery |
| Girl series 2 | `716290031` | Community gallery |
| Girl series 3 | `717612598` | Community gallery |
| Girl series 4 | `719203606` | Community gallery |
| Girl series 5 | `718062072` | Community gallery |
| Lockers | `683434834` | Facilities section |
| Coaching online | `706831462` | Coaching teaser |
| Man blue court | `610186315` | Courts /lapangan hero |
| Man pink court action | `623543940` | Coaching hero |
| Woman focused | `623469767` | Coaching card |
| Padel News 1 | `654685881` | Community gallery / news |
| Padel News 2 | `654791175` | Community gallery / news |
| "Our Court" blue | `649480582` | Stats section bg |
| Logo | `672114908` | Navbar, footer, favicon |

---

## Technical Notes

- Follows exact same Next.js App Router structure as `client-xteam-padel`
- `lib/site.ts` for club constants (name, address, phone, Ayo URL)
- `lib/i18n.tsx` for bilingual context + `useLang` hook
- `components/nav.tsx`, `components/footer.tsx` shared
- `components/animated-text.tsx`, `components/section-reveal.tsx` as in xteam
- Additional: `components/cursor.tsx` (custom lime cursor), `components/marquee.tsx`
- All images go in `public/images/` with descriptive names
- Logo PNG processed with `sharp` or CSS `mix-blend-mode: multiply` to remove white bg
- `next.config.ts` with `images.unoptimized: false`, no external domains needed (local images only)
- Booking links: `https://ayo.co.id/v/the-padel`

---

## Out of Scope
- CMS / admin panel
- Real-time booking integration (redirect to Ayo)
- User accounts
- Payment processing
