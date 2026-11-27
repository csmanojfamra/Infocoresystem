// Central site configuration. Update contact details and the production URL here.
export const site = {
  name: "Infotech Core System",
  shortName: "InfotechCore",
  tagline: "Cloud core banking for credit co-operative societies",
  description:
    "Cloud-based SaaS software for credit co-operative societies: member & share management, savings, FD, RD, daily deposits, loans, gold loans, accounting, MIS and compliance reports — with a mobile collection app for field agents.",
  metaDescription:
    "Cloud credit co-operative society software: deposits, loans, gold loan, daily collection app, accounting & compliance reports. Book a free demo.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.infotechcoresystem.com",
  // TODO: replace with real contact details before going live
  phone: "+91 00000 00000",
  phoneHref: "tel:+910000000000",
  whatsapp: "910000000000",
  email: "sales@infotechcoresystem.com",
  address: "India",
  locale: "en_IN",
};

export const nav = [
  { label: "Features", href: "/features" },
  { label: "Modules", href: "/modules" },
  { label: "Solutions", href: "/solutions" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
];

export const absoluteUrl = (path = "/") => new URL(path, site.url).toString();
