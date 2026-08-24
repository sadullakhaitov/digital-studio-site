/**
 * Single source of truth for brand/contact placeholders.
 * Replace the bracketed values once real business details are available —
 * every page reads from here, so this is the only file that needs editing.
 */
export const siteConfig = {
  name: "[NAME]",
  positioning: "Veb-dasturchi va raqamli yechimlar",
  title: "[NAME] — Veb-dasturchi va raqamli yechimlar",
  description:
    "Men bizneslar va shaxslar uchun zamonaviy veb-saytlar, landing page'lar, Telegram botlar va professional prezentatsiyalar yarataman. Toshkentda ishlayman, masofadan butun O'zbekiston bo'ylab loyihalar bilan ishlashim mumkin.",
  heroHeadline: "Biznesingizni rivojlantiruvchi raqamli yechimlar.",
  heroSubtext:
    "Men bizneslar va shaxslar uchun zamonaviy veb-saytlar, landing page'lar, Telegram botlar va professional raqamli tajribalar yarataman.",
  // TODO: replace with the real production domain before launch
  url: "https://example.com",
  locale: "uz_UZ",
  themeColor: "#0A0A0C",
  location: {
    city: "Toshkent",
    region: "Toshkent shahri",
    country: "O'zbekiston",
    countryCode: "UZ",
  },
  contact: {
    telegramHandle: "[TELEGRAM]",
    telegramUrl: "#",
    phone: "[PHONE]",
    phoneHref: "tel:+998000000000",
    email: "[EMAIL]",
    emailHref: "mailto:[EMAIL]",
  },
  social: {
    telegram: "#",
    instagram: "#",
    github: "#",
    linkedin: "#",
  },
} as const;

export type SiteConfig = typeof siteConfig;
