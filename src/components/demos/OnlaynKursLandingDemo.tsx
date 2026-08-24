import Image from "next/image";
import { Video, Code2, Users, Award, Check } from "lucide-react";
import { DemoBanner } from "@/components/demos/DemoBanner";

const ACCENT = "#22c7a9";

const modules = [
  { number: "01", title: "Dasturlash asoslari", description: "O'zgaruvchilar, sikllar va mantiqiy fikrlash." },
  { number: "02", title: "Veb-sahifalar yaratish", description: "HTML, CSS va responsive dizayn." },
  { number: "03", title: "JavaScript va interaktivlik", description: "Sahifaga hayot bag'ishlash." },
  { number: "04", title: "Amaliy loyiha", description: "O'zingizning birinchi veb-saytingizni yaratasiz." },
];

const formatFeatures = [
  { icon: Video, title: "Video darslar", description: "Istalgan vaqtda, o'z tezligingizda ko'ring." },
  { icon: Code2, title: "Amaliy topshiriqlar", description: "Har bir mavzudan so'ng mustahkamlovchi mashqlar." },
  { icon: Users, title: "Mentor yordami", description: "Savollaringizga tezkor javob olasiz." },
  { icon: Award, title: "Sertifikat", description: "Kursni yakunlab, sertifikat qo'lga kiritasiz." },
];

const included = ["4 modul, 30+ video dars", "Amaliy topshiriqlar va loyihalar", "Mentor bilan aloqa", "Yakuniy sertifikat"];

export function OnlaynKursLandingDemo() {
  return (
    <main className="min-h-screen bg-[#0a0f0d] text-white">
      <DemoBanner projectSlug="onlayn-kurs-landing-page" accentClassName="bg-[#22c7a9] hover:bg-[#1cab92]" />

      <section className="relative overflow-hidden">
        <Image
          src="/images/portfolio/onlayn-kurs-landing-page.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f0d] via-[#0a0f0d]/80 to-[#0a0f0d]/40" />
        <div className="relative mx-auto max-w-5xl px-6 py-28 text-center sm:py-36">
          <p className="text-sm font-semibold uppercase tracking-[0.2em]" style={{ color: ACCENT }}>
            Raqamli Akademiya
          </p>
          <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-bold leading-tight sm:text-6xl">
            Dasturlashni noldan o&apos;rganing
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base text-white/70 sm:text-lg">
            4 modul, amaliy loyihalar va mentor yordami bilan birinchi veb-saytingizni yaratishni o&apos;rganasiz.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#offer"
              className="rounded-full px-7 py-3 text-sm font-semibold text-[#0a0f0d] transition-transform hover:scale-105"
              style={{ backgroundColor: ACCENT }}
            >
              Kursga yozilish
            </a>
            <a
              href="#curriculum"
              className="rounded-full border border-white/20 px-7 py-3 text-sm font-semibold text-white transition-colors hover:border-white/50"
            >
              Dastur bilan tanishish
            </a>
          </div>
        </div>
      </section>

      <section id="curriculum" className="border-t border-white/10 py-20">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-center text-sm font-semibold uppercase tracking-[0.2em]" style={{ color: ACCENT }}>
            Dastur
          </p>
          <h2 className="mt-3 text-center text-3xl font-bold sm:text-4xl">Nimalarni o&apos;rganasiz</h2>
          <div className="mt-12 space-y-8">
            {modules.map((module) => (
              <div key={module.number} className="flex gap-5 border-t border-white/10 pt-6 first:border-t-0 first:pt-0">
                <span className="font-mono text-sm" style={{ color: ACCENT }}>
                  {module.number}
                </span>
                <div>
                  <h3 className="text-base font-semibold">{module.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/60">{module.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {formatFeatures.map((feature) => (
              <div key={feature.title} className="transition-transform duration-300 hover:-translate-y-1">
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-xl"
                  style={{ backgroundColor: `${ACCENT}22`, color: ACCENT }}
                >
                  <feature.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="offer" className="border-t border-white/10 py-20">
        <div className="mx-auto max-w-md px-6">
          <div className="rounded-2xl p-8 text-center" style={{ backgroundColor: `${ACCENT}14`, boxShadow: `0 0 0 1px ${ACCENT}55` }}>
            <p className="text-sm font-medium uppercase tracking-wide text-white/60">To&apos;liq kurs</p>
            <p className="mt-3 text-4xl font-bold">
              890 000 <span className="text-base font-normal text-white/50">so&apos;m</span>
            </p>
            <ul className="mt-6 space-y-2.5 text-left">
              {included.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-white/75">
                  <Check className="h-4 w-4 shrink-0" style={{ color: ACCENT }} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <a
              href="#"
              className="mt-7 inline-flex w-full items-center justify-center rounded-full px-7 py-3 text-sm font-semibold text-[#0a0f0d] transition-transform hover:scale-105"
              style={{ backgroundColor: ACCENT }}
            >
              Hoziroq yozilish
            </a>
          </div>
          <p className="mt-4 text-center text-xs text-white/60">Namuna narx — illyustrativ maqsadda.</p>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-xs text-white/60">
        Bu — namuna sahifa. &quot;Raqamli Akademiya&quot; haqiqiy biznes emas.
      </footer>
    </main>
  );
}
