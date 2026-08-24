import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { footerNav } from "@/content/nav";
import { siteConfig } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 sm:py-16 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-2">
          <Link href="/" className="text-lg font-semibold tracking-tight text-foreground">
            {siteConfig.name}
          </Link>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">{siteConfig.positioning}</p>
          <SocialLinks className="mt-6" />
        </div>

        <nav aria-label="Footer navigatsiyasi">
          <p className="text-sm font-medium text-foreground">Sahifalar</p>
          <ul className="mt-4 space-y-3">
            {footerNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-muted transition-colors hover:text-accent">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-sm font-medium text-foreground">Aloqa</p>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            <li>
              {siteConfig.location.city}, {siteConfig.location.country}
            </li>
            <li>
              <a href={siteConfig.contact.emailHref} className="transition-colors hover:text-accent">
                {siteConfig.contact.email}
              </a>
            </li>
            <li>
              <a href={siteConfig.contact.telegramUrl} className="transition-colors hover:text-accent">
                {siteConfig.contact.telegramHandle}
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-border py-6">
        <Container>
          <p className="text-xs text-muted">
            © {year} {siteConfig.name}. Barcha huquqlar himoyalangan.
          </p>
        </Container>
      </div>
    </footer>
  );
}
