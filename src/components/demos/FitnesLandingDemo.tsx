import Image from "next/image";
import { Dumbbell, Flame, Heart, Swords, Check } from "lucide-react";
import { DemoBanner } from "@/components/demos/DemoBanner";
import { cn } from "@/lib/cn";

const ACCENT = "#ff5a36";

const stats = [
  { value: "500+", label: "a'zo" },
  { value: "12", label: "yo'nalish" },
  { value: "7/24", label: "ochiq zal" },
];

const programs = [
  { icon: Dumbbell, title: "Kuch mashqlari", description: "Og'irlik bilan ishlash va texnika nazorati." },
  { icon: Flame, title: "Krossfit", description: "Yuqori intensivlikdagi guruh mashg'ulotlari." },
  { icon: Heart, title: "Yoga va cho'zilish", description: "Tiklanish va moslashuvchanlik uchun darslar." },
  { icon: Swords, title: "Boks", description: "Texnika va kondisiya bo'yicha mashg'ulotlar." },
];

const plans = [
  { name: "Boshlang'ich", price: "250 000", period: "/oy", features: ["Zalga kirish", "Asosiy uskunalar"] },
  {
    name: "Standart",
    price: "400 000",
    period: "/oy",
    features: ["Zalga kirish", "Guruh mashg'ulotlari", "Shaxsiy shkaf"],
    highlighted: true,
  },
  {
    name: "Premium",
    price: "600 000",
    period: "/oy",
    features: ["Barcha Standart imkoniyatlar", "Shaxsiy murabbiy", "Sauna"],
  },
];

export function FitnesLandingDemo() {
  return (
    <main className="min-h-screen bg-[#0c0b0a] text-white">
      <DemoBanner projectSlug="fitnes-landing-page" accentClassName="bg-[#ff5a36] hover:bg-[#e64a28]" />

      <section className="relative overflow-hidden">
        <Image
          src="/images/portfolio/fitnes-landing-page.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0b0a] via-[#0c0b0a]/75 to-[#0c0b0a]/30" />
        <div className="relative mx-auto max-w-5xl px-6 py-28 text-center sm:py-36">
          <p className="text-sm font-semibold uppercase tracking-[0.2em]" style={{ color: ACCENT }}>
            Kuch Fitness Klub
          </p>
          <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-bold leading-tight sm:text-6xl">
            Formangizni his qiling. Bugundan boshlang.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base text-white/70 sm:text-lg">
            Zamonaviy uskunalar, professional murabbiylar va sizga mos dastur — birinchi qadamni bugun tashlang.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#plans"
              className="rounded-full px-7 py-3 text-sm font-semibold text-[#0c0b0a] transition-transform hover:scale-105"
              style={{ backgroundColor: ACCENT }}
            >
              Bepul sinov darsiga yozilish
            </a>
            <a
              href="#programs"
              className="rounded-full border border-white/20 px-7 py-3 text-sm font-semibold text-white transition-colors hover:border-white/50"
            >
              Yo&apos;nalishlarni ko&apos;rish
            </a>
          </div>

          <div className="mx-auto mt-16 grid max-w-md grid-cols-3 gap-6 border-t border-white/10 pt-10">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl font-bold" style={{ color: ACCENT }}>
                  {stat.value}
                </p>
                <p className="mt-1 text-xs uppercase tracking-wide text-white/50">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="programs" className="border-t border-white/10 py-20">
        <div className="mx-auto max-w-5xl px-6">
          <p className="text-center text-sm font-semibold uppercase tracking-[0.2em]" style={{ color: ACCENT }}>
            Yo&apos;nalishlar
          </p>
          <h2 className="mt-3 text-center text-3xl font-bold sm:text-4xl">O&apos;zingizga mosini tanlang</h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {programs.map((program) => (
              <div key={program.title} className="transition-transform duration-300 hover:-translate-y-1">
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-xl"
                  style={{ backgroundColor: `${ACCENT}22`, color: ACCENT }}
                >
                  <program.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-semibold">{program.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{program.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="plans" className="border-t border-white/10 py-20">
        <div className="mx-auto max-w-5xl px-6">
          <p className="text-center text-sm font-semibold uppercase tracking-[0.2em]" style={{ color: ACCENT }}>
            A&apos;zolik
          </p>
          <h2 className="mt-3 text-center text-3xl font-bold sm:text-4xl">Rejalar va narxlar</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={cn(
                  "rounded-2xl border p-7 transition-transform duration-300 hover:-translate-y-1",
                  plan.highlighted ? "border-transparent" : "border-white/10",
                )}
                style={plan.highlighted ? { backgroundColor: `${ACCENT}14`, boxShadow: `0 0 0 1px ${ACCENT}55` } : undefined}
              >
                <h3 className="text-lg font-semibold">{plan.name}</h3>
                <p className="mt-3 text-3xl font-bold">
                  {plan.price} <span className="text-sm font-normal text-white/50">so&apos;m{plan.period}</span>
                </p>
                <ul className="mt-5 space-y-2.5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-white/70">
                      <Check className="h-4 w-4 shrink-0" style={{ color: ACCENT }} aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-4 text-center text-xs text-white/60">Namuna narxlar — illyustrativ maqsadda.</p>
        </div>
      </section>

      <section className="border-t border-white/10 py-20 text-center">
        <h2 className="text-3xl font-bold sm:text-4xl">Birinchi qadamni bugun tashlang</h2>
        <a
          href="#"
          className="mt-8 inline-flex rounded-full px-7 py-3 text-sm font-semibold text-[#0c0b0a] transition-transform hover:scale-105"
          style={{ backgroundColor: ACCENT }}
        >
          Bepul sinov darsiga yozilish
        </a>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-xs text-white/60">
        Bu — namuna sahifa. &quot;Kuch Fitness Klub&quot; haqiqiy biznes emas.
      </footer>
    </main>
  );
}
