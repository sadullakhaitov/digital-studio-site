import Image from "next/image";
import { Coffee, MapPin, Wifi, Clock } from "lucide-react";
import { DemoBanner } from "@/components/demos/DemoBanner";

const ACCENT = "#f2994a";

const features = [
  { icon: Coffee, title: "Yangi qovurilgan qahva", description: "Har kuni yangi qovurilgan don ishlatiladi." },
  { icon: MapPin, title: "Qulay joylashuv", description: "Shahar markazida, yetib borish oson." },
  { icon: Wifi, title: "Bepul Wi-Fi", description: "Ishlash yoki dam olish uchun qulay muhit." },
  { icon: Clock, title: "Har kuni ochiq", description: "09:00 dan 23:00 gacha xizmat ko'rsatamiz." },
];

const menu = [
  { name: "Cappuccino", price: "25 000 so'm" },
  { name: "Latte", price: "27 000 so'm" },
  { name: "Uy tortlari", price: "20 000 so'm" },
  { name: "Breakfast set", price: "45 000 so'm" },
];

export function KafeLandingDemo() {
  return (
    <main className="min-h-screen bg-[#120d0a] text-white">
      <DemoBanner projectSlug="kafe-landing-page" accentClassName="bg-[#f2994a] hover:bg-[#e8873d]" />

      <section className="relative overflow-hidden">
        <Image
          src="/images/portfolio/kafe-landing-page.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#120d0a] via-[#120d0a]/75 to-[#120d0a]/30" />
        <div className="relative mx-auto max-w-5xl px-6 py-28 text-center sm:py-36">
          <p className="text-sm font-semibold uppercase tracking-[0.2em]" style={{ color: ACCENT }}>
            Barno Kafe
          </p>
          <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-bold leading-tight sm:text-6xl">
            Har bir chashka — yangi boshlanish
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base text-white/70 sm:text-lg">
            Yangi qovurilgan qahva, uy taomlari va issiq muhit. Do&apos;stlar bilan uchrashish yoki ishlash uchun
            qulay joy.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#menu"
              className="rounded-full px-7 py-3 text-sm font-semibold text-[#120d0a] transition-transform hover:scale-105"
              style={{ backgroundColor: ACCENT }}
            >
              Menyuni ko&apos;rish
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/20 px-7 py-3 text-sm font-semibold text-white transition-colors hover:border-white/50"
            >
              Stol band qilish
            </a>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 py-20">
        <div className="mx-auto grid max-w-5xl gap-8 px-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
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
      </section>

      <section id="menu" className="border-t border-white/10 py-20">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-center text-sm font-semibold uppercase tracking-[0.2em]" style={{ color: ACCENT }}>
            Menyu
          </p>
          <h2 className="mt-3 text-center text-3xl font-bold sm:text-4xl">Sevimli taomlarimizdan namunalar</h2>
          <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {menu.map((item) => (
              <div key={item.name} className="flex items-center justify-between py-4">
                <span className="text-white/85">{item.name}</span>
                <span className="font-medium" style={{ color: ACCENT }}>
                  {item.price}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-center text-xs text-white/60">Namuna narxlar — illyustrativ maqsadda.</p>
        </div>
      </section>

      <section id="contact" className="border-t border-white/10 py-20 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em]" style={{ color: ACCENT }}>
          Bizni toping
        </p>
        <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Bugun bizga tashrif buyuring</h2>
        <p className="mt-4 text-white/60">Toshkent shahri, markaziy ko&apos;cha · Har kuni 09:00–23:00</p>
        <a
          href="#"
          className="mt-8 inline-flex rounded-full px-7 py-3 text-sm font-semibold text-[#120d0a] transition-transform hover:scale-105"
          style={{ backgroundColor: ACCENT }}
        >
          Yo&apos;nalishni ko&apos;rish
        </a>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-xs text-white/60">
        Bu — namuna sahifa. &quot;Barno Kafe&quot; haqiqiy biznes emas.
      </footer>
    </main>
  );
}
