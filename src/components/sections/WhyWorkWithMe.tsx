import { UserCheck, Sparkles, Smartphone, Target } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";

const items = [
  {
    icon: UserCheck,
    title: "Individual yondashuv",
    description: "Har bir loyiha mijozning maqsadi va ehtiyojlariga moslab ishlab chiqiladi.",
  },
  {
    icon: Sparkles,
    title: "Zamonaviy dizayn",
    description: "Toza, zamonaviy va professional vizual uslub.",
  },
  {
    icon: Smartphone,
    title: "Responsive",
    description: "Mobil, planshet va desktopda bir xil sifatda ishlaydi.",
  },
  {
    icon: Target,
    title: "Biznesga yo'naltirilgan",
    description: "Maqsad — nafaqat chiroyli, balki biznes uchun foydali yechim yaratish.",
  },
];

export function WhyWorkWithMe() {
  return (
    <section className="border-t border-border py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="Nega men bilan" title="Men bilan ishlashning afzalliklari" />
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => (
            <FadeIn key={item.title} delay={index * 80}>
              <item.icon className="h-6 w-6 text-accent" aria-hidden="true" />
              <h3 className="mt-4 text-base font-semibold text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
