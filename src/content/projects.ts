import type { ServiceSlug } from "./services";

export type ProjectCategory = ServiceSlug;

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  /**
   * True for concept/demo projects built to show the kind of work on offer,
   * not attributed to a real client. Always render this clearly in the UI —
   * never present a demo project as real client work.
   */
  isDemo: boolean;
  shortDescription: string;
  technologies: string[];
  overview: string;
  challenge: string;
  solution: string;
  result: string;
  featured: boolean;
  coverSeed: number;
  /** Local /public path to a decorative cover photo. Falls back to AbstractCover when absent. */
  image?: string;
  imageAlt?: string;
  /** True when a full interactive demo page exists at /portfolio/[slug]/demo. */
  hasLiveDemo?: boolean;
}

export const projects: Project[] = [
  {
    slug: "kafe-landing-page",
    title: "Kafe va restoran uchun landing page",
    category: "landing-page",
    isDemo: true,
    shortDescription:
      "Menyuni taqdim etuvchi va onlayn buyurtma so'rovini yig'uvchi bir sahifali konsept loyiha.",
    technologies: ["Next.js", "Tailwind CSS", "TypeScript"],
    overview:
      "Mahalliy kafe formatidagi biznes uchun menyuni, joylashuvni va aloqa ma'lumotlarini bitta aniq maqsad atrofida taqdim etuvchi landing page konsepti.",
    challenge:
      "Kichik F&B bizneslar ko'pincha ijtimoiy tarmoqlarda tarqoq ma'lumotga ega bo'ladi va mijozga aniq buyurtma yo'li taklif qilmaydi.",
    solution:
      "Menyu, joylashuv va aloqa ma'lumotlari bitta aniq CTA atrofida birlashtirildi; sahifa mobil qurilmalar uchun birinchi navbatda loyihalashtirildi.",
    result:
      "Natijada tez yuklanadigan, mobilga to'liq moslashgan va aniq harakatga chaqiruvga ega namuna sahifa yaratildi.",
    featured: true,
    coverSeed: 1,
    image: "/images/portfolio/kafe-landing-page.jpg",
    imageAlt: "Yorug' va issiq muhitli kafe interyeri, yog'och stollar va osma lampalar",
    hasLiveDemo: true,
  },
  {
    slug: "talim-markazi-sayti",
    title: "Ta'lim markazi uchun korporativ sayt",
    category: "web-development",
    isDemo: true,
    shortDescription:
      "Kurslar, o'qituvchilar va ro'yxatdan o'tish jarayonini taqdim etuvchi ko'p sahifali konsept sayt.",
    technologies: ["Next.js", "Tailwind CSS", "TypeScript"],
    overview:
      "Ta'lim markazi formatidagi biznes uchun kurslar katalogi, o'qituvchilar haqida ma'lumot va ro'yxatdan o'tish oqimini o'z ichiga olgan ko'p sahifali sayt konsepti.",
    challenge:
      "Ta'lim markazlari uchun eng muhim narsa — potentsial o'quvchiga kurslar haqida tez va aniq ma'lumot berish hamda ro'yxatdan o'tishni osonlashtirish.",
    solution:
      "Aniq navigatsiya strukturasi, har bir kurs uchun alohida sahifa va ko'zga ko'rinadigan ro'yxatdan o'tish CTA'lari bilan sayt arxitekturasi ishlab chiqildi.",
    result:
      "Natijada tushunarli struktura, tez yuklanish va SEO-tayyor sahifalarga ega bo'lgan namuna korporativ sayt yaratildi.",
    featured: false,
    coverSeed: 2,
    image: "/images/portfolio/talim-markazi-sayti.jpg",
    imageAlt: "Zamonaviy o'quv markazida kattalar uchun trening, ekran oldida taqdimot",
  },
  {
    slug: "dokon-buyurtma-bot",
    title: "Do'kon uchun buyurtma qabul qiluvchi Telegram bot",
    category: "telegram-bot",
    isDemo: true,
    shortDescription:
      "Mahsulotlar katalogi, savat va buyurtma jarayonini avtomatlashtiruvchi Telegram bot konsepti.",
    technologies: ["Node.js", "Telegram Bot API", "PostgreSQL"],
    overview:
      "Kichik onlayn do'kon uchun mahsulotlarni ko'rish, savatga qo'shish va buyurtma berish jarayonini to'liq Telegram ichida amalga oshiruvchi bot konsepti.",
    challenge:
      "Ko'plab kichik do'konlar buyurtmalarni qo'lda, xabarlar orqali qabul qiladi — bu xatolarga va vaqt yo'qotishga olib keladi.",
    solution:
      "Mahsulotlar katalogi, savat logikasi va admin uchun buyurtmalar oqimini o'z ichiga olgan bot ssenariysi ishlab chiqildi va Telegram Bot API orqali amalga oshirildi.",
    result:
      "Natijada buyurtma jarayoni avtomatlashtirilgan, admin tomonga tartiblangan xabarnomalar yuboriladigan namuna yechim yaratildi.",
    featured: false,
    coverSeed: 3,
    image: "/images/portfolio/dokon-buyurtma-bot.jpg",
    imageAlt: "Kiyim-kechak do'koni egasi planshet ushlagan holda, orqada tokchalarda mahsulotlar",
  },
  {
    slug: "fitnes-landing-page",
    title: "Fitnes klub uchun landing page",
    category: "landing-page",
    isDemo: true,
    shortDescription:
      "A'zolik sotib olish va bepul sinov mashg'ulotiga yozilishni osonlashtiruvchi, energetik uslubdagi bir sahifali konsept.",
    technologies: ["Next.js", "Tailwind CSS", "TypeScript"],
    overview:
      "Zamonaviy fitnes klub formatidagi biznes uchun xizmatlar, a'zolik rejalari va bepul sinov mashg'ulotiga yozilish imkoniyatini bitta sahifada taqdim etuvchi landing page konsepti.",
    challenge:
      "Fitnes klublar ko'pincha ijtimoiy tarmoqlarda tarqoq ma'lumotga ega bo'ladi va yangi mijozga aniq \"birinchi qadam\" (masalan, bepul sinov darsi) taklif qilmaydi.",
    solution:
      "Xizmatlar, a'zolik rejalari va bitta aniq CTA (\"Bepul sinov darsiga yozilish\") atrofida quyuq, energetik vizual uslubga ega sahifa tuzildi.",
    result:
      "Natijada tez yuklanadigan, mobil qurilmalarda qulay va aniq konversiya yo'liga ega namuna sahifa yaratildi.",
    featured: true,
    coverSeed: 5,
    image: "/images/portfolio/fitnes-landing-page.jpg",
    imageAlt: "Zamonaviy fitnes zali, mashina va vazn uskunalari xira yorug'likda",
    hasLiveDemo: true,
  },
  {
    slug: "onlayn-kurs-landing-page",
    title: "Onlayn kurs uchun landing page",
    category: "landing-page",
    isDemo: true,
    shortDescription:
      "Kursga ro'yxatdan o'tishni va dastur tafsilotlarini aniq taqdim etuvchi konversiyaga yo'naltirilgan sahifa.",
    technologies: ["Next.js", "Tailwind CSS", "TypeScript"],
    overview:
      "Onlayn kurs yoki treninglarni sotish uchun dastur tarkibi, o'quv formati va ro'yxatdan o'tish jarayonini bitta aniq maqsad atrofida taqdim etuvchi landing page konsepti.",
    challenge:
      "Ta'lim mahsulotlari ko'pincha juda ko'p matn bilan tushuntiriladi, bu esa potentsial o'quvchini charchatib, ro'yxatdan o'tishdan qaytarishi mumkin.",
    solution:
      "Dastur tarkibi qisqa va aniq bloklarga bo'lindi, har bir bo'lim keyingi qadamga (ro'yxatdan o'tish) olib boradigan aniq CTA bilan yakunlandi.",
    result:
      "Natijada tushunarli struktura va aniq ro'yxatdan o'tish yo'liga ega, mobilga to'liq moslashgan namuna sahifa yaratildi.",
    featured: true,
    coverSeed: 6,
    image: "/images/portfolio/onlayn-kurs-landing-page.jpg",
    imageAlt: "Quloqchin taqib, noutbuk oldida diqqat bilan darsni kuzatayotgan talaba",
    hasLiveDemo: true,
  },
  {
    slug: "startup-pitch-deck",
    title: "Startup uchun pitch deck dizayni",
    category: "presentations",
    isDemo: true,
    shortDescription:
      "Investorlar oldida taqdim etish uchun izchil vizual uslubga ega pitch deck konsepti.",
    technologies: ["PowerPoint", "Figma"],
    overview:
      "Erta bosqichdagi startup formatidagi loyiha uchun muammo, yechim, bozor va jamoa bo'limlarini o'z ichiga olgan pitch deck konsepti.",
    challenge:
      "Investorlar bilan uchrashuvda cheklangan vaqt ichida g'oyani aniq va ishonchli tarzda yetkazish kerak bo'ladi.",
    solution:
      "Ma'lumot mantiqiy ketma-ketlikka joylashtirildi va har bir slayd bir xil vizual tizimga (rang, shrift, tarkib) bo'ysundirildi.",
    result:
      "Natijada aniq struktura va professional ko'rinishga ega, taqdimot uchun tayyor namuna deck yaratildi.",
    featured: false,
    coverSeed: 4,
    image: "/images/portfolio/startup-pitch-deck.jpg",
    imageAlt: "Konferensiya xonasida jamoa taqdimot ekrani oldida yig'ilmoqda",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getRelatedProjects(current: Project, limit = 3): Project[] {
  return projects
    .filter((project) => project.slug !== current.slug && project.category === current.category)
    .concat(projects.filter((project) => project.slug !== current.slug && project.category !== current.category))
    .slice(0, limit);
}
