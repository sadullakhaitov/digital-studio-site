import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";
import { TelegramIcon, InstagramIcon, GitHubIcon, LinkedInIcon } from "@/components/icons/brand-icons";

const links = [
  { name: "Telegram", href: siteConfig.social.telegram, Icon: TelegramIcon },
  { name: "Instagram", href: siteConfig.social.instagram, Icon: InstagramIcon },
  { name: "GitHub", href: siteConfig.social.github, Icon: GitHubIcon },
  { name: "LinkedIn", href: siteConfig.social.linkedin, Icon: LinkedInIcon },
];

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex items-center gap-3", className)}>
      {links.map(({ name, href, Icon }) => (
        <li key={name}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={name}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-accent hover:text-accent"
          >
            <Icon className="h-4 w-4" />
          </a>
        </li>
      ))}
    </ul>
  );
}
