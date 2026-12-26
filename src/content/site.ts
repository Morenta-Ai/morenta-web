export type NavItem = {
  label: string;
  href: string;
};

export const site = {
  name: "Morenta",
  legalName: "Morenta (Pvt) Ltd",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Morenta is a software studio in Colombo, Sri Lanka. We design, build and maintain mobile apps, web platforms and AI systems for companies in Sri Lanka and abroad.",
  location: "Colombo, Sri Lanka",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "morentapvtltd@gmail.com",
  nav: [
    { label: "Services", href: "/#services" },
    { label: "Work", href: "/#work" },
    { label: "Process", href: "/#process" },
    { label: "About", href: "/#about" },
    { label: "FAQ", href: "/#faq" },
  ] satisfies NavItem[],
};
