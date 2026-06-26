"use client";

import Link from "next/link";
import Logo from "@/components/logo";
import { NAV_LINKS, SITE, AYO_URL } from "@/lib/site";
import { useLang } from "@/lib/i18n";

const COPY = {
  id: {
    menu: "Menu",
    contact: "Kontak",
    follow: "Ikuti Kami",
    bookCta: "Book Sekarang",
    copyright: "© 2026 The Padel Jogja. Semua hak dilindungi.",
  },
  en: {
    menu: "Menu",
    contact: "Contact",
    follow: "Follow Us",
    bookCta: "Book Now",
    copyright: "© 2026 The Padel Jogja. All rights reserved.",
  },
};

export default function Footer() {
  const { lang } = useLang();
  const copy = COPY[lang];

  return (
    <footer className="bg-tp-navy border-t-2 border-tp-lime/20">
      <div className="mx-auto max-w-5xl px-6 pt-16 pb-8">

        {/* Brand — centered */}
        <div className="flex flex-col items-center text-center mb-14">
          <Link href="/">
            <Logo className="h-16 w-auto" white />
          </Link>
          <p
            className="text-white/40 text-sm mt-5 mb-7"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            {SITE.tagline[lang]}
          </p>
          <Link
            href={AYO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-7 py-3 bg-tp-lime text-tp-navy font-bold uppercase tracking-widest text-sm hover:bg-white transition-colors duration-200"
            style={{ fontFamily: "var(--font-barlow-condensed)" }}
          >
            {copy.bookCta}
          </Link>
        </div>

        {/* 3 nav columns */}
        <div className="border-t border-white/5 pt-12 grid grid-cols-1 sm:grid-cols-3 gap-10 mb-12 text-center">
          {/* Menu */}
          <div>
            <h3
              className="text-tp-lime/50 uppercase tracking-[0.2em] text-xs mb-5"
              style={{ fontFamily: "var(--font-barlow-condensed)" }}
            >
              {copy.menu}
            </h3>
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-white transition-colors duration-200 text-sm uppercase tracking-wider"
                    style={{ fontFamily: "var(--font-barlow-condensed)" }}
                  >
                    {link[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3
              className="text-tp-lime/50 uppercase tracking-[0.2em] text-xs mb-5"
              style={{ fontFamily: "var(--font-barlow-condensed)" }}
            >
              {copy.contact}
            </h3>
            <ul
              className="flex flex-col gap-3 text-sm text-white/60"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              <li>{SITE.address}</li>
              <li>
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors duration-200"
                >
                  @the.padeljogja
                </a>
              </li>
            </ul>
          </div>

          {/* Follow */}
          <div>
            <h3
              className="text-tp-lime/50 uppercase tracking-[0.2em] text-xs mb-5"
              style={{ fontFamily: "var(--font-barlow-condensed)" }}
            >
              {copy.follow}
            </h3>
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 text-white/60 hover:text-white transition-colors duration-200 text-sm"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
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
              @the.padeljogja
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5">
          <p
            className="text-white/25 text-xs"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            {copy.copyright}
          </p>
          <p
            className="text-white/25 uppercase tracking-[0.3em] text-xs"
            style={{ fontFamily: "var(--font-bebas-neue)" }}
          >
            See You On Court
          </p>
        </div>
      </div>
    </footer>
  );
}
