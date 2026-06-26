"use client";

import { useState, useEffect } from "react";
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
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        backgroundColor: scrolled ? "rgba(13,27,56,0.96)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled
          ? "1px solid rgba(190,255,0,0.12)"
          : "1px solid transparent",
      }}
    >
      <div className="mx-auto max-w-7xl px-6 relative flex items-center justify-between h-[72px]">
        {/* Logo */}
        <Link href="/" className="flex items-center relative z-10">
          <Logo className="h-14 w-auto" white />
        </Link>

        {/* Desktop nav — absolutely centered on the bar */}
        <nav className="hidden md:flex items-center gap-8 absolute inset-x-0 justify-center pointer-events-none">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="relative text-white/60 hover:text-white transition-colors duration-200 uppercase tracking-widest text-sm pb-1 pointer-events-auto"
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

        <div className="hidden md:flex items-center gap-4 relative z-10">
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
          {[
            { to: 45, ty: 7 },
            { to: 0, ty: 0 },
            { to: -45, ty: -7 },
          ].map((bar, i) => (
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
          ))}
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
                    animate={
                      i === 1
                        ? { opacity: 0 }
                        : { rotate: deg, y: i === 0 ? 7 : -7 }
                    }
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
                    style={{
                      fontFamily: "var(--font-bebas-neue)",
                      fontSize: "clamp(3rem,10vw,4.5rem)",
                    }}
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
