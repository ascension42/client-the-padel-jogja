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
