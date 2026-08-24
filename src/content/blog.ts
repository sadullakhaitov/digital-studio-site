export type BlogCategory =
  | "Web Development"
  | "Biznes"
  | "Telegram Botlar"
  | "SEO"
  | "Dizayn"
  | "Texnologiya";

export const blogCategories: BlogCategory[] = [
  "Web Development",
  "Biznes",
  "Telegram Botlar",
  "SEO",
  "Dizayn",
  "Texnologiya",
];

export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] };

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  tags: string[];
  publishedAt: string;
  updatedAt?: string;
  author: string;
  coverSeed: number;
  /** Local /public path to a decorative cover photo. Falls back to AbstractCover when absent. */
  image?: string;
  imageAlt?: string;
  content: ContentBlock[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "landing-page-nima",
    title: "Landing page nima va u qanday ishlaydi?",
    excerpt:
      "Landing page nima ekanini, u oddiy veb-saytdan nimasi bilan farq qilishini va qachon kerak bo'lishini sodda tilda tushuntiramiz.",
    category: "Web Development",
    tags: ["landing page", "veb-sayt", "konversiya"],
    publishedAt: "2026-06-10",
    author: "[NAME]",
    coverSeed: 1,
    image: "/images/blog/landing-page-nima.jpg",
    imageAlt: "Kod yozilgan ekranli noutbuk ish stolida",
    content: [
      {
        type: "paragraph",
        text: "Landing page — foydalanuvchini bitta aniq harakatga undash uchun yaratilgan bir sahifali veb-resurs. Bu harakat buyurtma berish, ro'yxatdan o'tish, qo'ng'iroq qilish yoki formani to'ldirish bo'lishi mumkin. Oddiy ko'p sahifali saytdan farqli o'laroq, landing page diqqatni chalg'itadigan ortiqcha menyu va bo'limlarsiz quriladi.",
      },
      {
        type: "heading",
        text: "Landing page qanday ishlaydi?",
      },
      {
        type: "paragraph",
        text: "Odatda landing page reklama kampaniyasi (Instagram, Google yoki boshqa kanal) bilan birga ishlaydi. Foydalanuvchi reklamani ko'radi, havolani bosadi va aynan shu maqsad uchun yaratilgan sahifaga tushadi. Sahifada ortiqcha havolalar yo'qligi sababli, e'tibor faqat bitta harakatga qaratiladi.",
      },
      {
        type: "heading",
        text: "Landing page kimlarga kerak?",
      },
      {
        type: "list",
        items: [
          "Reklama kampaniyasi orqali mahsulot yoki xizmat sotayotgan bizneslar",
          "Yangi mahsulot yoki xizmatni bozorga chiqarayotgan kompaniyalar",
          "Aksiya yoki chegirma tarqatayotgan do'kon va restoranlar",
          "Kurs yoki treningga ro'yxatdan o'tishni yig'ayotgan ta'lim markazlari",
        ],
      },
      {
        type: "heading",
        text: "Xulosa",
      },
      {
        type: "paragraph",
        text: "Agar sizning maqsadingiz aniq bo'lsa — masalan, mahsulot sotish yoki ro'yxatdan o'tkazish — landing page ko'p hollarda oddiy saytga qaraganda yaxshiroq natija beradi, chunki u aynan shu bitta maqsad uchun optimallashtirilgan bo'ladi.",
      },
    ],
  },
  {
    slug: "biznesga-veb-sayt-nima-uchun-kerak",
    title: "Biznesga nima uchun veb-sayt kerak?",
    excerpt:
      "Ijtimoiy tarmoqlar bor bo'lsa ham, nega ko'plab bizneslar uchun professional veb-sayt hali ham muhim ekanini ko'rib chiqamiz.",
    category: "Biznes",
    tags: ["veb-sayt", "biznes", "ishonch"],
    publishedAt: "2026-07-02",
    author: "[NAME]",
    coverSeed: 2,
    image: "/images/blog/biznesga-veb-sayt-nima-uchun-kerak.jpg",
    imageAlt: "Kichik biznes egasi noutbuk oldida telefonda gaplashmoqda",
    content: [
      {
        type: "paragraph",
        text: "Ko'plab kichik bizneslar Instagram yoki Telegram kanali bilan cheklanib qolishadi. Bu boshlanish uchun yaxshi, ammo veb-sayt biznesga bir nechta narsani beradi — ijtimoiy tarmoq esa ularning barchasini bera olmaydi.",
      },
      {
        type: "heading",
        text: "1. Ishonch va professional ko'rinish",
      },
      {
        type: "paragraph",
        text: "O'z domenida ishlaydigan veb-sayt mijozga biznes jiddiy va uzoq muddatli ekanini ko'rsatadi. Bu ayniqsa yangi mijozlar birinchi marta biznes bilan tanishayotganda muhim.",
      },
      {
        type: "heading",
        text: "2. To'liq nazorat",
      },
      {
        type: "paragraph",
        text: "Ijtimoiy tarmoq platformalarining qoidalari va algoritmlari o'zgarib turadi. Veb-sayt esa to'liq sizning nazoratingizda bo'ladi — dizayn, struktura va kontentni istalganicha boshqarish mumkin.",
      },
      {
        type: "heading",
        text: "3. Qidiruv tizimlaridan mijoz topish",
      },
      {
        type: "paragraph",
        text: "To'g'ri sozlangan veb-sayt Google qidiruvida topilishi mumkin — bu reklama uchun to'lamasdan ham yangi mijozlar kelishini anglatadi.",
      },
      {
        type: "heading",
        text: "Xulosa",
      },
      {
        type: "paragraph",
        text: "Ijtimoiy tarmoqlar va veb-sayt bir-birini almashtirmaydi — ular birgalikda ishlaganda eng yaxshi natijani beradi.",
      },
    ],
  },
  {
    slug: "telegram-bot-biznesga-yordami",
    title: "Telegram bot biznesga qanday yordam beradi?",
    excerpt:
      "Telegram botlar buyurtma qabul qilish, mijozlar bilan aloqa va ichki jarayonlarni qanday avtomatlashtirishi haqida.",
    category: "Telegram Botlar",
    tags: ["telegram bot", "avtomatlashtirish", "biznes"],
    publishedAt: "2026-07-20",
    author: "[NAME]",
    coverSeed: 3,
    image: "/images/blog/telegram-bot-biznesga-yordami.jpg",
    imageAlt: "Qo'lda smartfon ushlab, ekranga teginayotgan inson",
    content: [
      {
        type: "paragraph",
        text: "O'zbekistonda Telegram eng ko'p ishlatiladigan messenjerlardan biri. Shu sababli biznes uchun Telegram bot mijozlar bilan to'g'ridan-to'g'ri va tezkor aloqa o'rnatishning samarali usuliga aylangan.",
      },
      {
        type: "heading",
        text: "Buyurtmalarni avtomatlashtirish",
      },
      {
        type: "paragraph",
        text: "Mahsulotlar katalogi, savat va buyurtma tasdiqlash jarayonini bot ichida amalga oshirish orqali qo'lda yozishmalarga ketadigan vaqt sezilarli darajada qisqaradi.",
      },
      {
        type: "heading",
        text: "Tez-tez beriladigan savollarga javob",
      },
      {
        type: "paragraph",
        text: "Ish vaqti, narxlar yoki xizmat haqida tez-tez beriladigan savollarga bot avtomatik javob berishi mumkin — bu jamoaning vaqtini bo'shatadi.",
      },
      {
        type: "heading",
        text: "Xabarnoma va eslatmalar",
      },
      {
        type: "paragraph",
        text: "Bot mijozlarga buyurtma holati, aksiyalar yoki muhim yangiliklar haqida avtomatik xabarnoma yuborishi mumkin.",
      },
      {
        type: "list",
        items: [
          "Buyurtma va savat logikasi",
          "FAQ va avtomatik javoblar",
          "Lidlarni yig'ish va saqlash",
          "Admin uchun xabarnomalar",
        ],
      },
      {
        type: "heading",
        text: "Xulosa",
      },
      {
        type: "paragraph",
        text: "Telegram bot katta byudjetsiz ham biznes jarayonlarini avtomatlashtirishning amaliy usuli hisoblanadi.",
      },
    ],
  },
  {
    slug: "professional-prezentatsiya-qanday-tayyorlanadi",
    title: "Professional prezentatsiya qanday tayyorlanadi?",
    excerpt:
      "Ishonchli va tushunarli prezentatsiya yaratishda struktura, vizual uslub va ma'lumot ketma-ketligi qanday rol o'ynashini ko'rib chiqamiz.",
    category: "Dizayn",
    tags: ["prezentatsiya", "pitch deck", "dizayn"],
    publishedAt: "2026-08-05",
    author: "[NAME]",
    coverSeed: 4,
    image: "/images/blog/professional-prezentatsiya-qanday-tayyorlanadi.jpg",
    imageAlt: "Zamonaviy ofis xonasida jamoa yig'ilishi va muhokama",
    content: [
      {
        type: "paragraph",
        text: "Yaxshi prezentatsiya faqat chiroyli slaydlardan iborat emas — u ma'lumotni tomoshabin uchun tushunarli va ishonchli tarzda tuzilmalashtiradi.",
      },
      {
        type: "heading",
        text: "1. Mantiqiy struktura",
      },
      {
        type: "paragraph",
        text: "Har bir prezentatsiya aniq boshlanish, asosiy qism va xulosaga ega bo'lishi kerak. Investorlar uchun pitch deck'da bu odatda muammo, yechim, bozor va jamoa ketma-ketligini anglatadi.",
      },
      {
        type: "heading",
        text: "2. Izchil vizual uslub",
      },
      {
        type: "paragraph",
        text: "Bir xil rang palitrasi, shrift va tarkib tizimidan foydalanish prezentatsiyani professional va yagona butunlik sifatida ko'rsatadi.",
      },
      {
        type: "heading",
        text: "3. Kam matn, aniq vizual",
      },
      {
        type: "paragraph",
        text: "Har bir slaydda faqat asosiy fikr bo'lishi kerak. Ortiqcha matn tomoshabin e'tiborini asosiy xabardan chalg'itadi.",
      },
      {
        type: "heading",
        text: "Xulosa",
      },
      {
        type: "paragraph",
        text: "To'g'ri struktura va izchil dizayn — har qanday mavzudagi prezentatsiyani ishonchli va tushunarli qiladi.",
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getRelatedPosts(current: BlogPost, limit = 3): BlogPost[] {
  return blogPosts
    .filter((post) => post.slug !== current.slug && post.category === current.category)
    .concat(blogPosts.filter((post) => post.slug !== current.slug && post.category !== current.category))
    .slice(0, limit);
}
