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
    bookBody:
      "Booking mudah dan cepat melalui platform Ayo. Pilih lapangan, tanggal, dan jam sesukamu.",
    bookCta: "Booking via Ayo",
    infoHead: "INFORMASI",
    address: "Yogyakarta, Indonesia",
    hours: "Setiap hari, pukul 06.00 sampai 22.00",
    faqHead: "PERTANYAAN UMUM",
    faqs: [
      {
        q: "Apakah bisa booking on-the-spot?",
        a: "Bisa, selama lapangan masih tersedia. Namun kami sarankan booking via Ayo untuk menjamin lapangan tersedia.",
      },
      {
        q: "Berapa lama minimum booking?",
        a: "Minimum 1 jam per lapangan.",
      },
      {
        q: "Apakah tersedia rental raket dan bola?",
        a: "Ya, raket dan bola tersedia untuk disewa. Tanyakan langsung ke staf kami.",
      },
      {
        q: "Bagaimana cara ikut coaching?",
        a: "Booking via Ayo dan pilih sesi coaching, atau hubungi kami via Instagram untuk program yang lebih spesifik.",
      },
    ],
  },
  en: {
    hero: "CONTACT",
    heroSub: "Reach out to us or book a court directly",
    bookHead: "BOOK A COURT",
    bookBody:
      "Easy and fast booking via the Ayo platform. Choose your court, date, and time.",
    bookCta: "Book via Ayo",
    infoHead: "INFORMATION",
    address: "Yogyakarta, Indonesia",
    hours: "Every day, 6:00 AM to 10:00 PM",
    faqHead: "FREQUENTLY ASKED QUESTIONS",
    faqs: [
      {
        q: "Can I book on the spot?",
        a: "Yes, as long as a court is available. However, we recommend booking via Ayo to guarantee your court.",
      },
      {
        q: "What is the minimum booking duration?",
        a: "Minimum 1 hour per court.",
      },
      {
        q: "Is racket and ball rental available?",
        a: "Yes, rackets and balls are available to rent. Ask our staff on-site.",
      },
      {
        q: "How do I join coaching?",
        a: "Book via Ayo and select a coaching session, or contact us via Instagram for more specific programs.",
      },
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
          <h1
            className="text-white leading-none mb-4"
            style={{
              fontFamily: "var(--font-bebas-neue)",
              fontSize: "clamp(4rem,10vw,9rem)",
            }}
          >
            <AnimatedText text={c.hero} mount />
          </h1>
          <p
            className="text-white/55 text-lg"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            {c.heroSub}
          </p>
        </div>
      </section>

      {/* Main grid */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-16">
          {/* Booking card */}
          <SectionReveal direction="left">
            <div className="p-10 border-2 border-tp-lime">
              <h2
                className="text-white leading-none mb-4"
                style={{
                  fontFamily: "var(--font-bebas-neue)",
                  fontSize: "clamp(2rem,4vw,3rem)",
                }}
              >
                {c.bookHead}
              </h2>
              <p
                className="text-white/60 mb-8 leading-relaxed"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                {c.bookBody}
              </p>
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
            <h2
              className="text-white leading-none mb-8"
              style={{
                fontFamily: "var(--font-bebas-neue)",
                fontSize: "clamp(2rem,4vw,3rem)",
              }}
            >
              {c.infoHead}
            </h2>
            <ul className="flex flex-col gap-5">
              {[c.address, c.hours].map((label, i) => (
                <li key={i} className="flex items-start gap-4">
                  <span
                    className="text-tp-lime shrink-0 mt-1 text-xs"
                    aria-hidden
                    style={{ fontFamily: "var(--font-bebas-neue)" }}
                  >
                    +
                  </span>
                  <span
                    className="text-white/65 text-base"
                    style={{ fontFamily: "var(--font-space-grotesk)" }}
                  >
                    {label}
                  </span>
                </li>
              ))}
              <li className="flex items-start gap-4">
                <span
                  className="text-tp-lime shrink-0 mt-1 text-xs"
                  aria-hidden
                  style={{ fontFamily: "var(--font-bebas-neue)" }}
                >
                  +
                </span>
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
            <h2
              className="text-white leading-none mb-12 text-center"
              style={{
                fontFamily: "var(--font-bebas-neue)",
                fontSize: "clamp(2.5rem,5vw,4rem)",
              }}
            >
              {c.faqHead}
            </h2>
          </SectionReveal>
          <div className="flex flex-col divide-y divide-white/10">
            {c.faqs.map((faq, i) => (
              <SectionReveal key={i} delay={i * 0.08}>
                <details className="py-6 group">
                  <summary className="flex items-center justify-between cursor-pointer list-none">
                    <span
                      className="text-white font-medium pr-6"
                      style={{ fontFamily: "var(--font-space-grotesk)" }}
                    >
                      {faq.q}
                    </span>
                    <span
                      className="text-tp-lime shrink-0 text-2xl group-open:rotate-45 transition-transform duration-300"
                      style={{ fontFamily: "var(--font-bebas-neue)" }}
                    >
                      +
                    </span>
                  </summary>
                  <p
                    className="mt-4 text-white/55 text-sm leading-relaxed"
                    style={{ fontFamily: "var(--font-space-grotesk)" }}
                  >
                    {faq.a}
                  </p>
                </details>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
