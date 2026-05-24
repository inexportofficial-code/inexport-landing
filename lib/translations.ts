export const translations = {
  id: {
    nav: {
      home: "Beranda",
      about: "Tentang Kami",
      academy: "Akademi Ekspor",
      services: "Layanan Ekspor",
      resources: "Sumber Daya",
      partners: "Mitra",
      contact: "Kontak",
      consultation: "Konsultasi",
      openApp: "Buka Aplikasi",
    },
    home: {
      badge: "Dari Nusantara untuk Dunia",
      headline1: "Bawa Produk Lokal Indonesia ke",
      headline2: "Pasar Global",
      subheadline:
        "INEXPORT membantu pelaku usaha, UMKM, dan eksportir pemula belajar ekspor, menemukan buyer global, membaca peluang pasar, dan mengelola proses ekspor secara digital.",
      primaryCta: "Mulai Belajar Ekspor",
      secondaryCta: "Cari Buyer Global",
      appCta: "Buka Aplikasi Inexport",
    },
    common: {
      learnMore: "Pelajari Selengkapnya",
      getStarted: "Mulai Sekarang",
      bookConsultation: "Konsultasi",
      openApp: "Buka Aplikasi",
      sendMessage: "Kirim Pesan",
      explore: "Jelajahi",
    },
  },

  en: {
    nav: {
      home: "Home",
      about: "About Us",
      academy: "Export Academy",
      services: "Export Services",
      resources: "Resources",
      partners: "Partners",
      contact: "Contact",
      consultation: "Book Consultation",
      openApp: "Open App",
    },
    home: {
      badge: "From Nusantara to the World",
      headline1: "Bring Indonesian Local Products to",
      headline2: "Global Markets",
      subheadline:
        "INEXPORT helps businesses, MSMEs, and beginner exporters learn export, find global buyers, discover market opportunities, and manage export processes digitally.",
      primaryCta: "Start Learning Export",
      secondaryCta: "Find Global Buyers",
      appCta: "Open Inexport App",
    },
    common: {
      learnMore: "Learn More",
      getStarted: "Get Started",
      bookConsultation: "Book Consultation",
      openApp: "Open App",
      sendMessage: "Send Message",
      explore: "Explore",
    },
  },
} as const

export type Locale = keyof typeof translations
export type Translation = typeof translations.id