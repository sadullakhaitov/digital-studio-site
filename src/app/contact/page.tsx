import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactForm } from "@/components/forms/ContactForm";
import { TelegramIcon } from "@/components/icons/brand-icons";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Aloqa",
  description:
    "Loyihangiz haqida yozing — landing page, veb-sayt, Telegram bot yoki prezentatsiya bo'yicha bepul maslahat oling.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <Breadcrumbs items={[{ name: "Bosh sahifa", path: "/" }, { name: "Aloqa", path: "/contact" }]} />
        <SectionHeading
          as="h1"
          eyebrow="Aloqa"
          title="Loyihangizni muhokama qilaylik"
          description="Quyidagi formani to'ldiring yoki to'g'ridan-to'g'ri Telegram orqali yozing — imkon qadar tezroq javob beraman."
          className="mt-8 max-w-2xl"
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_0.8fr]">
          <ContactForm />

          <aside className="h-fit space-y-6">
            <a
              href={siteConfig.contact.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent/50"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <TelegramIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm text-muted">Telegram orqali yozing</p>
                <p className="font-semibold text-foreground">{siteConfig.contact.telegramHandle}</p>
              </div>
            </a>

            <div className="rounded-2xl border border-border bg-surface p-5">
              <p className="text-sm text-muted">Telefon</p>
              <a
                href={siteConfig.contact.phoneHref}
                className="mt-1 block font-semibold text-foreground transition-colors hover:text-accent"
              >
                {siteConfig.contact.phone}
              </a>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-5">
              <p className="text-sm text-muted">Email</p>
              <a
                href={siteConfig.contact.emailHref}
                className="mt-1 block font-semibold text-foreground transition-colors hover:text-accent"
              >
                {siteConfig.contact.email}
              </a>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-5">
              <p className="text-sm text-muted">Joylashuv</p>
              <p className="mt-1 font-semibold text-foreground">
                {siteConfig.location.city}, {siteConfig.location.country}
              </p>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
