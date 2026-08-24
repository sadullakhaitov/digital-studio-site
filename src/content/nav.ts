export interface NavItem {
  label: string;
  href: string;
}

export const mainNav: NavItem[] = [
  { label: "Bosh sahifa", href: "/" },
  { label: "Xizmatlar", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Men haqimda", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Aloqa", href: "/contact" },
];

export const footerNav: NavItem[] = [
  { label: "Xizmatlar", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Men haqimda", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Aloqa", href: "/contact" },
];

export const headerCta = "Loyiha boshlash";
