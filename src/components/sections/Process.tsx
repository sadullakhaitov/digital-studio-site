import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";

const steps = [
  { number: "01", title: "Muhokama", description: "Maqsad va talablarni birgalikda aniqlaymiz." },
  { number: "02", title: "Rejalashtirish", description: "Struktura, funksionallik va texnik yechimni belgilaymiz." },
  { number: "03", title: "Dizayn", description: "Vizual yo'nalish va interfeysni ishlab chiqamiz." },
  { number: "04", title: "Dasturlash", description: "Yechimni quramiz va sinovdan o'tkazamiz." },
  {
    number: "05",
    title: "Ishga tushirish",
    description: "Optimallashtiramiz, joylashtiramiz va yakuniy mahsulotni topshiramiz.",
  },
];

export function Process() {
  return (
    <section className="border-t border-border py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="Jarayon" title="Ishlash tartibi" />
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, index) => (
            <li key={step.number}>
              <FadeIn delay={index * 80} className="border-t-2 border-accent pt-5">
                <span className="font-mono text-sm text-accent">{step.number}</span>
                <h3 className="mt-2 text-base font-semibold text-foreground">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
              </FadeIn>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
