export type ServiceSlug =
  | "landing-page"
  | "web-development"
  | "telegram-bot"
  | "presentations";

export interface ServiceBenefit {
  title: string;
  description: string;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface Service {
  slug: ServiceSlug;
  icon: "LayoutTemplate" | "Globe" | "Bot" | "Presentation";
  title: string;
  shortDescription: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  heroSubtext: string;
  whatIsIt: string[];
  whoNeedsIt: string[];
  benefits: ServiceBenefit[];
  included: string[];
  faq: ServiceFaqItem[];
}

export const services: Service[] = [
  {
    slug: "landing-page",
    icon: "LayoutTemplate",
    title: "Landing Page",
    shortDescription:
      "Mahsulot yoki xizmatingizni bitta aniq maqsad atrofida taqdim etadigan, konversiyaga yo'naltirilgan sahifalar.",
    seoTitle: "Landing Page Yaratish Toshkent, O'zbekiston",
    seoDescription:
      "Landing page yaratish xizmati — konversiyaga yo'naltirilgan, tez yuklanadigan va mobilga moslashgan sahifalar. Toshkent va butun O'zbekiston bo'ylab masofaviy ishlayman.",
    h1: "Landing Page Yaratish",
    heroSubtext:
      "Mahsulotingiz, xizmatingiz yoki aksiyangiz uchun bitta aniq maqsadga qaratilgan, natija beradigan landing page.",
    whatIsIt: [
      "Landing page — foydalanuvchini bitta aniq harakatga (buyurtma berish, ro'yxatdan o'tish, bog'lanish) undash uchun yaratilgan bir sahifali veb-resurs. Oddiy ko'p sahifali saytdan farqli o'laroq, landing page diqqatni chalg'itadigan ortiqcha elementlarsiz, faqat bitta konversiya maqsadiga xizmat qiladi.",
      "Shu sababli reklama kampaniyalari, mahsulot lansirlari va aksiyalar uchun landing page yaratish odatiy veb-saytga qaraganda ko'pincha yuqoriroq konversiya ko'rsatkichini beradi.",
    ],
    whoNeedsIt: [
      "Instagram yoki Google reklamasiga sahifa kerak bo'lgan bizneslar",
      "Yangi mahsulot yoki xizmatni bozorga chiqarayotgan kompaniyalar",
      "Restoran, kafe va savdo nuqtalari uchun aksiya sahifalari",
      "Ta'lim markazlari — kurslarni sotish uchun",
      "Onlayn buyurtma yoki ro'yxatdan o'tishni yig'ish kerak bo'lgan har qanday biznes",
    ],
    benefits: [
      {
        title: "Yuqori konversiya",
        description:
          "Bitta aniq CTA (harakatga chaqiruv) atrofida qurilgan struktura foydalanuvchini chalg'itmasdan maqsadga yetaklaydi.",
      },
      {
        title: "Tez ishga tushirish",
        description:
          "Bir sahifalik hajm tufayli landing page odatiy ko'p sahifali saytga nisbatan tezroq tayyor bo'ladi.",
      },
      {
        title: "Mobilga to'liq moslashgan",
        description:
          "Reklama trafigining katta qismi mobil qurilmalardan kelishini hisobga olib, har bir landing page mobil-birinchi tarzda quriladi.",
      },
      {
        title: "SEO-tayyor struktura",
        description:
          "To'g'ri sarlavhalar, meta ma'lumotlar va tez yuklanish — qidiruv tizimlari va reklama platformalari uchun ham qulay.",
      },
    ],
    included: [
      "Maqsadga yo'naltirilgan struktura va matn taklifi",
      "Zamonaviy, minimal va professional dizayn",
      "To'liq responsive (mobil, planshet, desktop) kodlash",
      "Tezkor yuklanish uchun optimizatsiya",
      "Aloqa formasi yoki buyurtma formasi integratsiyasi",
      "SEO-tayyor HTML struktura (sarlavhalar, meta teglar)",
      "Asosiy analytics ulash imkoniyati",
    ],
    faq: [
      {
        question: "Landing page va oddiy veb-sayt o'rtasidagi farq nima?",
        answer:
          "Oddiy veb-sayt bir nechta bo'lim va sahifadan iborat bo'lib, umumiy ma'lumot beradi. Landing page esa bitta aniq maqsad (masalan, buyurtma yoki ro'yxatdan o'tish) uchun mo'ljallangan bitta sahifadan iborat va konversiyaga yo'naltirilgan.",
      },
      {
        question: "Landing page qancha vaqtda tayyor bo'ladi?",
        answer:
          "Muddat sahifa hajmi va kontent tayyorligiga bog'liq. Loyiha boshida aniq muddat kelishib olinadi va jarayon bosqichma-bosqich boradi.",
      },
      {
        question: "Narx nimaga bog'liq?",
        answer:
          "Narxga sahifa murakkabligi, dizayn hajmi, animatsiyalar va qo'shimcha integratsiyalar (to'lov tizimi, CRM va h.k.) ta'sir qiladi. Aniq narx loyiha talablarini muhokama qilgandan so'ng beriladi.",
      },
      {
        question: "Landing page uchun tayyor matn va rasmlar kerakmi?",
        answer:
          "Yo'q, shart emas. Agar tayyor kontent bo'lmasa, struktura va matn taklifini birgalikda ishlab chiqamiz.",
      },
    ],
  },
  {
    slug: "web-development",
    icon: "Globe",
    title: "Veb-sayt",
    shortDescription:
      "Biznes va shaxsiy brendlar uchun zamonaviy, tez va qidiruv tizimlariga tayyor veb-saytlar.",
    seoTitle: "Sayt Yaratish, Web Sayt Yasash Toshkent",
    seoDescription:
      "Professional sayt yaratish xizmati — biznes, korporativ va shaxsiy veb-saytlar. Zamonaviy dizayn, tezkor ishlash va SEO-tayyor struktura bilan.",
    h1: "Professional Veb-sayt Yaratish",
    heroSubtext:
      "Biznesingiz yoki shaxsiy brendingiz uchun ishonchli, tez va professional ko'rinishga ega veb-sayt.",
    whatIsIt: [
      "Veb-sayt yaratish — biznesingiz yoki shaxsiy brendingiz haqida to'liq ma'lumot beruvchi, mijozlar bilan ishonch o'rnatuvchi ko'p sahifali raqamli platforma yaratish jarayoni. To'g'ri qurilgan sayt yasash nafaqat chiroyli ko'rinish, balki biznes maqsadlariga xizmat qiluvchi funksionallikni ham anglatadi.",
      "Har bir loyiha — kichik biznes saytidan tortib korporativ veb-saytgacha — mijozning maqsadi, auditoriyasi va texnik talablariga moslab ishlab chiqiladi.",
    ],
    whoNeedsIt: [
      "Do'kon, kafe, klinika va boshqa mahalliy bizneslar",
      "Ta'lim markazlari va kurslar",
      "Turizm va mehmonxona xizmatlari",
      "Ekspertlar va shaxsiy brendlar uchun portfolio saytlar",
      "Korporativ ma'lumot va xizmatlarni taqdim etuvchi kompaniyalar",
    ],
    benefits: [
      {
        title: "Zamonaviy va professional dizayn",
        description:
          "Har bir sahifa aniq vizual ierarxiya va toza dizayn asosida quriladi — bu ishonchni oshiradi.",
      },
      {
        title: "To'liq responsive",
        description:
          "Sayt mobil, planshet va desktopda bir xil sifatda ishlaydi — hech qanday qism buzilmaydi yoki tashqariga chiqmaydi.",
      },
      {
        title: "Tezkor ishlash",
        description:
          "Optimallashtirilgan kod va rasmlar tufayli sahifalar tez yuklanadi — bu foydalanuvchi tajribasi va SEO uchun ham muhim.",
      },
      {
        title: "SEO-tayyor struktura",
        description:
          "To'g'ri HTML struktura, meta ma'lumotlar va ichki havolalar — Google qidiruvida topilish imkoniyatini oshiradi.",
      },
    ],
    included: [
      "Sayt strukturasi va sahifalar rejasi",
      "Zamonaviy UI/UX dizayn",
      "To'liq responsive frontend dasturlash",
      "SEO-tayyor sahifa strukturasi",
      "Tezlik va performance optimizatsiyasi",
      "Aloqa formasi va asosiy integratsiyalar",
      "Domen va hosting bo'yicha maslahat",
    ],
    faq: [
      {
        question: "Sayt yaratish qancha vaqt oladi?",
        answer:
          "Sahifalar soni va funksionallikka qarab farq qiladi. Kichik biznes sayti va ko'p sahifali korporativ sayt uchun muddat boshida aniq kelishiladi.",
      },
      {
        question: "Sayt narxi nimaga bog'liq?",
        answer:
          "Narxga sahifalar soni, dizayn murakkabligi, funksionallik (masalan, ko'p tilli struktura yoki maxsus formalar) va integratsiyalar ta'sir qiladi.",
      },
      {
        question: "Tayyor saytni keyinchalik o'zim tahrirlay olamanmi?",
        answer:
          "Bu talabga bog'liq. Kelajakda admin panel orqali kontentni mustaqil boshqarish imkoniyati ham qo'shilishi mumkin.",
      },
      {
        question: "Domen va hostingni siz ta'minlaysizmi?",
        answer:
          "Domen va hosting bo'yicha maslahat beraman va sozlashda yordam ko'rsataman; ular odatda mijoz nomiga ro'yxatdan o'tkaziladi.",
      },
    ],
  },
  {
    slug: "telegram-bot",
    icon: "Bot",
    title: "Telegram Bot",
    shortDescription:
      "Buyurtma qabul qilish, mijozlar bilan aloqa va biznes jarayonlarini avtomatlashtiruvchi Telegram botlar.",
    seoTitle: "Telegram Bot Yaratish Xizmati Toshkent",
    seoDescription:
      "Biznes uchun Telegram bot yaratish — buyurtma botlari, mijozlarga xizmat ko'rsatish botlari va avtomatlashtirish yechimlari.",
    h1: "Telegram Bot Yaratish",
    heroSubtext:
      "Biznes jarayonlaringizni avtomatlashtiradigan, mijozlar bilan aloqani osonlashtiradigan Telegram bot.",
    whatIsIt: [
      "Telegram bot — Telegram ilovasi ichida ishlaydigan, muayyan vazifalarni avtomatik bajaradigan dastur. Telegram bot yaratish orqali buyurtmalarni qabul qilish, savol-javoblarga javob berish, xabarnomalar yuborish va boshqa takrorlanuvchi jarayonlarni avtomatlashtirish mumkin.",
      "O'zbekistonda Telegram eng ko'p ishlatiladigan messenjerlardan biri bo'lgani sababli, biznes uchun Telegram bot mijozlar bilan to'g'ridan-to'g'ri va tezkor aloqa kanaliga aylanadi.",
    ],
    whoNeedsIt: [
      "Onlayn buyurtma qabul qiladigan do'kon va restoranlar",
      "Mijozlarga tez-tez beriladigan savollarga javob berish kerak bo'lgan bizneslar",
      "Lidlarni (murojaatlarni) yig'ish va saqlash kerak bo'lgan kompaniyalar",
      "Mijozlarga muntazam xabarnoma yoki eslatma yuborish kerak bo'lgan xizmatlar",
      "Ichki jarayonlarni (masalan, buyurtmalar ro'yxati) avtomatlashtirmoqchi bo'lgan kichik jamoalar",
    ],
    benefits: [
      {
        title: "24/7 ishlaydi",
        description:
          "Bot tungi yoki dam olish kunlarida ham mijozlarga javob berishda va buyurtma qabul qilishda davom etadi.",
      },
      {
        title: "Vaqtni tejaydi",
        description:
          "Takrorlanuvchi savol va jarayonlarni avtomatlashtirish orqali qo'lda bajariladigan ish hajmi kamayadi.",
      },
      {
        title: "To'g'ridan-to'g'ri aloqa",
        description:
          "Mijozlar allaqachon ishlatayotgan platforma orqali aloqa o'rnatiladi — qo'shimcha ilova o'rnatish shart emas.",
      },
      {
        title: "Kengaytiriladigan",
        description:
          "Bot boshlang'ich funksionallikdan boshlab, biznes o'sishi bilan yangi imkoniyatlar bilan kengaytirilishi mumkin.",
      },
    ],
    included: [
      "Bot funksionalligi va foydalanuvchi ssenariysi rejasi",
      "Buyurtma qabul qilish yoki so'rovnoma logikasi",
      "Mijozlarga avtomatik javoblar (FAQ) tizimi",
      "Admin uchun xabarnoma va buyurtmalar oqimi",
      "Telegram Bot API orqali integratsiya",
      "Test va ishga tushirish",
    ],
    faq: [
      {
        question: "Telegram bot qanday vazifalarni bajara oladi?",
        answer:
          "Buyurtma qabul qilish, savol-javob (FAQ), lidlarni yig'ish, xabarnoma yuborish, oddiy ro'yxatdan o'tkazish va boshqa ko'plab avtomatlashtirish vazifalarini bajarishi mumkin.",
      },
      {
        question: "Bot yaratish uchun nima kerak bo'ladi?",
        answer:
          "Botning aniq vazifasi va foydalanuvchi ssenariysi kelishib olinadi, so'ngra Telegram Bot API asosida ishlab chiqiladi va sizning Telegram akkauntingizga bog'lanadi.",
      },
      {
        question: "Botni keyinchalik yangilash mumkinmi?",
        answer:
          "Ha, bot funksionalligi biznes ehtiyojlariga qarab kelajakda kengaytirilishi yoki o'zgartirilishi mumkin.",
      },
      {
        question: "Bot ma'lumotlarni qayerda saqlaydi?",
        answer:
          "Bot talab etilgan ma'lumotlarni (masalan, buyurtmalar) xavfsiz ma'lumotlar bazasida saqlaydi; aniq yechim loyiha talablariga qarab tanlanadi.",
      },
    ],
  },
  {
    slug: "presentations",
    icon: "Presentation",
    title: "Prezentatsiya",
    shortDescription:
      "Biznes taqdimotlari, pitch deck va sotuv prezentatsiyalari uchun professional slayd dizayni.",
    seoTitle: "Professional Prezentatsiya Tayyorlash Xizmati",
    seoDescription:
      "Prezentatsiya tayyorlash xizmati — biznes taqdimotlari, pitch deck va PowerPoint prezentatsiyalar uchun professional dizayn.",
    h1: "Professional Prezentatsiya Dizayni",
    heroSubtext:
      "G'oyangizni ishonchli va professional tarzda taqdim etadigan, izchil vizual uslubga ega prezentatsiya.",
    whatIsIt: [
      "Professional prezentatsiya tayyorlash — g'oya, mahsulot yoki biznesni aniq va ishonchli tarzda taqdim etish uchun slaydlarni vizual jihatdan izchil va tushunarli qilib loyihalash jarayoni. Yaxshi tayyorlangan prezentatsiya nafaqat chiroyli, balki ma'lumotni tushunarli tuzilmaga soladi.",
      "Bu xizmat startup pitch deck'laridan tortib universitet taqdimotlari va sotuv prezentatsiyalarigacha turli maqsadlar uchun mos keladi.",
    ],
    whoNeedsIt: [
      "Investorlar oldida chiqish qiladigan startuplar (pitch deck)",
      "Mijozlarga taklif taqdim etadigan sotuv jamoalari",
      "Talaba va o'qituvchilar — universitet taqdimotlari",
      "Kompaniya ichki hisobot va strategiya taqdimotlari",
      "Konferensiya yoki tadbirlarda chiqish qiladigan mutaxassislar",
    ],
    benefits: [
      {
        title: "Izchil vizual uslub",
        description:
          "Har bir slayd bir xil rang, shrift va tarkib tizimiga amal qiladi — bu professional taassurot yaratadi.",
      },
      {
        title: "Aniq va tushunarli struktura",
        description:
          "Ma'lumot mantiqiy ketma-ketlikda joylashtiriladi, shunda tomoshabin asosiy g'oyani osongina tushunadi.",
      },
      {
        title: "Ishonchli taqdimot",
        description:
          "Toza dizayn va aniq struktura auditoriya oldida ishonchni oshiradi — bu ayniqsa investor va mijozlar bilan uchrashuvlarda muhim.",
      },
      {
        title: "Istalgan formatda tayyor",
        description:
          "Prezentatsiya PowerPoint yoki boshqa kerakli formatda taqdim etiladi va istalgan qurilmada ochiladi.",
      },
    ],
    included: [
      "Kontent strukturasi va slaydlar ketma-ketligi",
      "Vizual uslub va rang palitrasi tanlash",
      "Har bir slaydning individual dizayni",
      "Grafik va diagrammalarni vizual jihatdan tartibga solish",
      "PowerPoint yoki kerakli formatda yakuniy fayl",
    ],
    faq: [
      {
        question: "Prezentatsiya uchun matn tayyorlab berasizmi?",
        answer:
          "Asosiy fokus vizual dizaynda, ammo matnni tuzilmalashtirish va qisqartirishda ham yordam beraman. To'liq kontent yozish alohida kelishiladi.",
      },
      {
        question: "Necha slaydgacha ishlash mumkin?",
        answer:
          "Slaydlar soni loyihaga qarab farq qiladi — qisqa pitch deck'dan tortib kengaytirilgan hisobot taqdimotigacha.",
      },
      {
        question: "Qaysi formatda topshirasiz?",
        answer:
          "Odatda PowerPoint (.pptx) formatida, zarur bo'lsa PDF yoki boshqa formatda ham taqdim etaman.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
