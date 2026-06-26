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
    intro:
      "The Padel Jogja memiliki empat lapangan dengan dua jenis surface berbeda - pink court dengan atmosfer yang ikonik dan blue court yang tenang dan presisi. Semua beratap dan dilengkapi pencahayaan profesional untuk sesi malam hari.",
    pinkTitle: "Pink Court",
    pinkDesc:
      "Dua lapangan pink ikonik The Padel Jogja. Surface premium dengan grip sempurna, cocok untuk semua level permainan. Tersedia untuk booking regular, private session, dan turnamen.",
    blueTitle: "Blue Court",
    blueDesc:
      "Dua lapangan blue court dengan suasana berbeda. Surface konsisten dan pencahayaan optimal untuk sesi malam maupun siang hari.",
    facilitiesHead: "FASILITAS",
    facilities: [
      "Locker room & shower",
      "Parkir luas",
      "Pencahayaan LED profesional",
      "Area duduk penonton",
      "Pro shop",
    ],
    pricingHead: "TARIF",
    weekday: "Senin – Jumat",
    weekend: "Sabtu – Minggu",
    peak: "Peak hours (16.00 – 21.00)",
    priceWD: "Rp 150.000 / jam",
    priceWE: "Rp 175.000 / jam",
    pricePeak: "Rp 200.000 / jam",
    bookCta: "Booking via Ayo",
    pricingNote:
      "* Harga per lapangan per jam. Booking minimal 1 jam.",
  },
  en: {
    hero: "OUR COURTS",
    heroSub: "4 premium international-standard courts in Yogyakarta",
    intro:
      "The Padel Jogja features four courts with two different surfaces - iconic pink courts and calm, precise blue courts. All are covered with professional LED lighting for evening sessions.",
    pinkTitle: "Pink Court",
    pinkDesc:
      "Two iconic pink courts. Premium surface with perfect grip, suitable for all levels. Available for regular booking, private sessions, and tournaments.",
    blueTitle: "Blue Court",
    blueDesc:
      "Two blue courts with a distinct atmosphere. Consistent surface and optimal lighting for both day and evening sessions.",
    facilitiesHead: "FACILITIES",
    facilities: [
      "Locker room & showers",
      "Ample parking",
      "Professional LED lighting",
      "Spectator seating",
      "Pro shop",
    ],
    pricingHead: "PRICING",
    weekday: "Monday – Friday",
    weekend: "Saturday – Sunday",
    peak: "Peak hours (4:00 PM – 9:00 PM)",
    priceWD: "IDR 150,000 / hour",
    priceWE: "IDR 175,000 / hour",
    pricePeak: "IDR 200,000 / hour",
    bookCta: "Book via Ayo",
    pricingNote:
      "* Price per court per hour. Minimum 1 hour booking.",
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
          <Image
            src="/images/courts-wide.jpg"
            alt="The Padel Jogja courts"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-tp-navy via-tp-navy/50 to-transparent" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 w-full">
          <h1
            className="text-white leading-none"
            style={{
              fontFamily: "var(--font-bebas-neue)",
              fontSize: "clamp(3.5rem,9vw,8rem)",
            }}
          >
            <AnimatedText text={c.hero} mount />
          </h1>
          <p
            className="text-white/60 mt-3 text-lg"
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

      {/* Pink Courts */}
      <section className="py-20 bg-tp-navy-light">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-12 items-center">
          <SectionReveal direction="left">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/images/court-pink-1.jpg"
                alt="Pink Court"
                fill
                className="object-cover"
              />
              <div className="absolute top-4 left-4">
                <span
                  className="inline-block px-4 py-2 bg-tp-pink text-white text-xs uppercase tracking-widest font-bold"
                  style={{ fontFamily: "var(--font-barlow-condensed)" }}
                >
                  Pink Court
                </span>
              </div>
            </div>
            <div className="mt-4 relative aspect-[16/7] overflow-hidden">
              <Image
                src="/images/court-pink-2.jpg"
                alt="Pink Court 2"
                fill
                className="object-cover"
              />
            </div>
          </SectionReveal>
          <SectionReveal direction="right" delay={0.1}>
            <div className="flex gap-4">
              <div className="w-1 self-stretch bg-tp-pink shrink-0" />
              <div>
                <h2
                  className="text-white leading-none mb-6"
                  style={{
                    fontFamily: "var(--font-bebas-neue)",
                    fontSize: "clamp(2.5rem,5vw,4rem)",
                  }}
                >
                  <AnimatedText text={c.pinkTitle} />
                </h2>
                <p
                  className="text-white/60 text-base leading-relaxed"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}
                >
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
                <h2
                  className="text-white leading-none mb-6"
                  style={{
                    fontFamily: "var(--font-bebas-neue)",
                    fontSize: "clamp(2.5rem,5vw,4rem)",
                  }}
                >
                  <AnimatedText text={c.blueTitle} />
                </h2>
                <p
                  className="text-white/60 text-base leading-relaxed"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}
                >
                  {c.blueDesc}
                </p>
              </div>
            </div>
          </SectionReveal>
          <SectionReveal direction="right" delay={0.1}>
            <div className="grid grid-cols-2 gap-3">
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src="/images/court-blue-1.jpg"
                  alt="Blue Court"
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span
                    className="inline-block px-3 py-1 bg-tp-lime text-tp-navy text-xs uppercase tracking-widest font-bold"
                    style={{ fontFamily: "var(--font-barlow-condensed)" }}
                  >
                    Blue Court
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <div className="relative flex-1 overflow-hidden">
                  <Image
                    src="/images/court-blue-2.jpg"
                    alt="Blue Court 2"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative flex-1 overflow-hidden">
                  <Image
                    src="/images/court-blue-net.jpg"
                    alt="Blue Court net detail"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Overhead panorama */}
      <section className="py-0">
        <SectionReveal>
          <div className="relative h-[40vh] min-h-[280px] w-full overflow-hidden">
            <Image
              src="/images/court-blue-overhead.jpg"
              alt="Tampilan udara lapangan padel"
              fill
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-tp-navy/40" />
          </div>
        </SectionReveal>
      </section>

      {/* Facilities */}
      <section className="py-20 bg-tp-navy-light">
        <div className="mx-auto max-w-7xl px-6">
          <SectionReveal>
            <h2
              className="text-white leading-none mb-12 text-center"
              style={{
                fontFamily: "var(--font-bebas-neue)",
                fontSize: "clamp(2.5rem,6vw,5rem)",
              }}
            >
              {c.facilitiesHead}
            </h2>
          </SectionReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-3xl mx-auto mb-12">
            {c.facilities.map((f, i) => (
              <SectionReveal key={i} delay={i * 0.06}>
                <div className="flex items-center gap-4 p-5 border border-white/10">
                  <span className="w-2 h-2 rounded-full bg-tp-lime shrink-0" />
                  <span
                    className="text-white/70 text-sm"
                    style={{ fontFamily: "var(--font-space-grotesk)" }}
                  >
                    {f}
                  </span>
                </div>
              </SectionReveal>
            ))}
          </div>
          <SectionReveal delay={0.2}>
            <div className="grid grid-cols-2 gap-4 max-w-2xl mx-auto">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src="/images/facility-lockers.jpg"
                  alt="Locker room"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src="/images/facility-inside.jpg"
                  alt="Fasilitas dalam ruangan"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6">
          <SectionReveal>
            <h2
              className="text-white leading-none mb-12 text-center"
              style={{
                fontFamily: "var(--font-bebas-neue)",
                fontSize: "clamp(2.5rem,6vw,5rem)",
              }}
            >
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
                <div
                  className={`p-8 text-center ${
                    p.accent ? "bg-tp-lime" : "border border-white/15"
                  }`}
                >
                  <p
                    className={`text-sm uppercase tracking-widest mb-4 ${
                      p.accent ? "text-tp-navy" : "text-white/50"
                    }`}
                    style={{ fontFamily: "var(--font-barlow-condensed)" }}
                  >
                    {p.label}
                  </p>
                  <p
                    className={`leading-none ${
                      p.accent ? "text-tp-navy" : "text-white"
                    }`}
                    style={{
                      fontFamily: "var(--font-bebas-neue)",
                      fontSize: "clamp(1.8rem,3vw,2.5rem)",
                    }}
                  >
                    {p.price}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
          <p
            className="text-white/35 text-xs text-center mb-10"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            {c.pricingNote}
          </p>
          <div className="text-center">
            <Link
              href={AYO_URL}
              target="_blank"
              rel="noopener noreferrer"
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
