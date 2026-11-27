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
  phone: "+91 84865 72188",
  phoneHref: "tel:+918486572188",
  landline: "03672 357262",
  landlineHref: "tel:+913672357262",
  whatsapp: "918486572188",
  email: "sabbiruddinahmed1@gmail.com",
  address: {
    street: "A T Road, Haiborgaon, Near Allahabad Bank",
    locality: "Haiborgaon, Nagaon",
    region: "Assam",
    postalCode: "782002",
    country: "IN",
  },
  addressText: "A T Road, Haiborgaon, Near Allahabad Bank, Haiborgaon, Nagaon – 782002, Assam",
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
