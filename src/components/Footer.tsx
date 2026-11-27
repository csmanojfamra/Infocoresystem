import Link from "next/link";
import { modules, solutions } from "@/lib/content";
import { site } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-400">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo light />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            Cloud core banking software for credit co-operative societies — deposits, loans, gold loan, agent app,
            accounting and compliance in one secure platform.
          </p>
          <ul className="mt-5 space-y-1.5 break-words text-sm">
            <li>
              <a href={site.phoneHref} className="hover:text-white">{site.phone}</a>
            </li>
            <li>
              <a href={site.landlineHref} className="hover:text-white">{site.landline}</a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a>
            </li>
            <li>
              <address className="not-italic leading-relaxed">{site.addressText}</address>
            </li>
          </ul>
        </div>

        <FooterCol title="Modules" className="lg:col-span-3"
          links={modules.slice(0, 7).map((m) => ({ label: m.name, href: `/modules/${m.slug}` }))} />
        <FooterCol title="Solutions" className="lg:col-span-3"
          links={solutions.map((s) => ({ label: s.name, href: `/solutions/${s.slug}` }))} />
        <FooterCol title="Company" className="lg:col-span-2"
          links={[
            { label: "Features", href: "/features" },
            { label: "Pricing", href: "/pricing" },
            { label: "About us", href: "/about" },
            { label: "Contact", href: "/contact" },
            { label: "Privacy policy", href: "/privacy-policy" },
          ]} />
      </div>
      <div className="border-t border-slate-800">
        <div className="container-x flex flex-col gap-2 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.name}. All rights reserved.</p>
          <p>Made in India for India&apos;s co-operative movement.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links, className = "" }: { title: string; links: { label: string; href: string }[]; className?: string }) {
  return (
    <div className={className}>
      <h2 className="text-sm font-semibold text-white">{title}</h2>
      <ul className="mt-4 space-y-2.5 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="hover:text-white">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
