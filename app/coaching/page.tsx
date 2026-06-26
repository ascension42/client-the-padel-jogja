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
        desc: "Sesi grup 4-6 pemain. Belajar bersama, latihan pola permainan, dan bangun chemistry tim. Cocok untuk kamu yang suka belajar sambil bersosialisasi.",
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
        desc: "Group session of 4-6 players. Learn together, practice game patterns, and build team chemistry. Great if you enjoy learning socially.",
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
          <Image src="/images/player-woman-focus.jpg" alt="Coaching" fill className="object-cover object-center" quality={90} sizes="100vw" />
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
          <Link
            href={AYO_URL}
            target="_blank"
            rel="noopener noreferrer"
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
