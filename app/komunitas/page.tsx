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
    intro: "The Padel Jogja bukan hanya lapangan, ini adalah rumah bagi pemain padel Yogyakarta. Dari pemula yang baru belajar hingga pemain berpengalaman yang haus kompetisi, semua ada di sini.",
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
    intro: "The Padel Jogja is more than courts. It is home for Yogyakarta's padel players. From beginners picking up a racket for the first time to experienced players craving competition, everyone belongs here.",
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
  "/images/player-action-pink.jpg",
];

export default function KomunitasPage() {
  const { lang } = useLang();
  const c = COPY[lang];

  return (
    <main className="pt-[72px]">
      {/* Hero */}
      <section className="relative h-[55vh] min-h-[400px] overflow-hidden flex items-end pb-16">
        <div className="absolute inset-0">
          <Image
            src="/images/community-players.jpg"
            alt="Komunitas The Padel Jogja"
            fill
            className="object-cover object-center"
            priority
            quality={90}
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-tp-navy via-tp-navy/55 to-tp-navy/20" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 w-full">
          <h1
            className="text-white leading-none"
            style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(3.5rem,9vw,8rem)" }}
          >
            <AnimatedText text={c.hero} mount />
          </h1>
          <p
            className="text-white/60 mt-3 text-lg max-w-xl"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            {c.heroSub}
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-6">
          <SectionReveal>
            <p
              className="text-white/65 text-xl leading-relaxed text-center"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              {c.intro}
            </p>
          </SectionReveal>
        </div>
      </section>

      {/* Gallery masonry */}
      <section className="py-20 bg-tp-navy-light">
        <div className="mx-auto max-w-7xl px-6">
          <SectionReveal>
            <h2
              className="text-white leading-none mb-12 text-center"
              style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(2.5rem,6vw,5rem)" }}
            >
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
            <h2
              className="text-white leading-none mb-14 text-center"
              style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(2.5rem,6vw,5rem)" }}
            >
              {c.eventsHead}
            </h2>
          </SectionReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {c.events.map((ev, i) => (
              <SectionReveal key={i} delay={i * 0.08}>
                <div className="flex gap-6 p-8 border border-white/10 hover:border-tp-lime/40 transition-colors duration-300">
                  <div className="w-12 h-12 rounded-full border-2 border-tp-lime flex items-center justify-center shrink-0">
                    <span
                      className="text-tp-lime font-bold"
                      style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "1.25rem" }}
                    >
                      {i + 1}
                    </span>
                  </div>
                  <div>
                    <h3
                      className="text-white mb-2"
                      style={{ fontFamily: "var(--font-barlow-condensed)", fontSize: "1.25rem", letterSpacing: "0.05em" }}
                    >
                      {ev.name}
                    </h3>
                    <p
                      className="text-white/55 text-sm leading-relaxed"
                      style={{ fontFamily: "var(--font-space-grotesk)" }}
                    >
                      {ev.desc}
                    </p>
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
          <h2
            className="text-tp-navy leading-none mb-4"
            style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(2.5rem,5vw,4rem)" }}
          >
            {c.followHead}
          </h2>
          <p
            className="text-tp-navy/70 mb-10 text-lg max-w-md mx-auto"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            {c.followBody}
          </p>
          <Link
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-tp-navy text-white uppercase tracking-widest text-sm hover:bg-tp-navy-light transition-colors duration-300"
            style={{ fontFamily: "var(--font-barlow-condensed)" }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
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
