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
    stat2val: "150k-200k",
    stat3: "Buka",
    stat3val: "Setiap Hari",
    stat4: "Yogyakarta",
    marquee: "THE PADEL JOGJA | 4 COURTS | YOGYAKARTA | BOOKING",
    brandHead: "BUKAN SEKADAR LAPANGAN PADEL",
    brandBody1:
      "The Padel Jogja menghadirkan empat lapangan premium standar internasional di jantung Yogyakarta. Dua court pink ikonik dan dua court biru -- setiap sesi punya karakternya sendiri.",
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
    stat2val: "IDR 150k-200k",
    stat3: "Open",
    stat3val: "Every Day",
    stat4: "Yogyakarta",
    marquee: "THE PADEL JOGJA | 4 COURTS | YOGYAKARTA | BOOK NOW",
    brandHead: "MORE THAN JUST COURTS",
    brandBody1:
      "The Padel Jogja brings four internationally-standard premium courts to the heart of Yogyakarta. Two iconic pink courts and two blue courts -- each session has its own character.",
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
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <section
      ref={heroRef}
      className="relative h-screen min-h-[600px] overflow-hidden flex items-center justify-center"
    >
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={{ y: imgY }}
      >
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
          className="text-white leading-none"
          style={{
            fontFamily: "var(--font-bebas-neue)",
            fontSize: "clamp(72px,15vw,172px)",
          }}
        >
          <span className="block">
            <AnimatedText text={copy.heroLine1} mount stagger={0.07} delay={0.3} />
          </span>

          {/* Lime rule between title lines */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.65, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="h-[3px] bg-tp-lime mx-auto mb-0 origin-left"
            style={{ width: "clamp(60px,8vw,100px)" }}
          />

          <span className="block mb-6">
            <AnimatedText text={copy.heroLine2} mount stagger={0.1} delay={0.5} />
          </span>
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
            { value: null, label: copy.stat2, extra: copy.stat2val },
            { value: null, label: copy.stat3, extra: copy.stat3val },
            { value: null, label: copy.stat4 },
          ].map((s, i) => (
            <div key={i} className="flex flex-col items-center gap-0.5">
              {s.value !== null ? (
                <span
                  className="text-tp-navy leading-none"
                  style={{
                    fontFamily: "var(--font-bebas-neue)",
                    fontSize: "clamp(2rem,4vw,3rem)",
                  }}
                >
                  <Counter to={s.value} />
                  {s.suffix}
                </span>
              ) : (
                <span
                  className="text-tp-navy leading-none"
                  style={{
                    fontFamily: "var(--font-bebas-neue)",
                    fontSize: "clamp(1.5rem,3vw,2.25rem)",
                  }}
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
        <SectionReveal
          direction="left"
          className="relative aspect-[3/4] md:aspect-auto md:h-[600px]"
        >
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
                style={{
                  fontFamily: "var(--font-bebas-neue)",
                  fontSize: "clamp(2.5rem,5vw,4rem)",
                }}
              >
                <AnimatedText text={copy.brandHead} stagger={0.04} />
              </h2>
              <p
                className="text-white/60 text-base leading-relaxed mb-5"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                {copy.brandBody1}
              </p>
              <p
                className="text-white/60 text-base leading-relaxed"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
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
    { name: copy.blueName, color: "#BEFF00", src: "/images/court-blue-2.jpg" },
  ];

  return (
    <section className="py-20 bg-tp-navy-light">
      <div className="mx-auto max-w-7xl px-6">
        <SectionReveal>
          <h2
            className="text-white leading-none mb-12 text-center"
            style={{
              fontFamily: "var(--font-bebas-neue)",
              fontSize: "clamp(3rem,7vw,6rem)",
            }}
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
            style={{
              fontFamily: "var(--font-bebas-neue)",
              fontSize: "clamp(2.5rem,6vw,5rem)",
            }}
          >
            <AnimatedText text={copy.communityHead} />
          </h2>
          <p
            className="text-white/65 text-lg mb-10 max-w-xl mx-auto"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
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
            style={{
              fontFamily: "var(--font-bebas-neue)",
              fontSize: "clamp(2.5rem,5vw,4.5rem)",
            }}
          >
            <AnimatedText text={copy.coachHead} />
          </h2>
          <p
            className="text-tp-navy/65 text-base leading-relaxed mb-8"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            {copy.coachBody}
          </p>
          <ul className="flex flex-col gap-3 mb-10">
            {copy.coachBullets.map((b, i) => (
              <li key={i} className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-tp-lime shrink-0" />
                <span
                  className="text-tp-navy/80 text-sm"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}
                >
                  {b}
                </span>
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
            <Image
              src="/images/coaching-online.jpg"
              alt="Coaching"
              fill
              className="object-cover"
            />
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
        <Image
          src="/images/court-pink-cta.jpg"
          alt=""
          fill
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-tp-navy/65" />
      </div>
      <div className="relative z-10 mx-auto max-w-2xl px-6 text-center">
        <SectionReveal>
          <h2
            className="text-white leading-none mb-6"
            style={{
              fontFamily: "var(--font-bebas-neue)",
              fontSize: "clamp(4rem,10vw,8rem)",
            }}
          >
            <AnimatedText text={copy.ctaHead} />
          </h2>
          <p
            className="text-white/65 text-lg mb-10"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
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
      <div style={{ fontFamily: "var(--font-barlow-condensed)" }}>
        <Marquee
          text={copy.marquee}
          className="py-5 bg-tp-navy border-y border-tp-lime/20 text-tp-lime text-2xl uppercase tracking-widest"
        />
      </div>
      <CourtsPreview copy={copy} />
      <CommunityTeaser copy={copy} />
      <CoachingTeaser copy={copy} />
      <FinalCTA copy={copy} />
    </main>
  );
}
