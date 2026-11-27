import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { CtaBand, IconBadge, PageHero } from "@/components/ui";
import { modules } from "@/lib/content";

export const metadata: Metadata = {
  title: "Credit Society Software Modules – Deposits, Loans, Gold Loan, Accounting",
  description:
    "Explore all modules of Infotech Core System: member & share management, savings, FD, RD, daily deposit agent app, loans, gold loan, accounting, MIS & compliance and multi-branch core banking.",
  alternates: { canonical: "/modules" },
};

export default function ModulesPage() {
  return (
    <>
      <PageHero
        eyebrow="Modules"
        title="Complete core banking modules for credit co-operative societies"
        intro="Each module is fully integrated with real-time accounting, so every transaction updates member ledgers, the general ledger and your reports instantly."
        crumbs={[{ name: "Modules", href: "/modules" }]}
      />
      <section className="py-16 sm:py-20">
        <div className="container-x">
          <ul className="grid gap-6 md:grid-cols-2">
            {modules.map((m) => (
              <li key={m.slug}>
                <Link href={`/modules/${m.slug}`} className="card group flex h-full gap-5">
                  <IconBadge name={m.icon} />
                  <div className="flex-1">
                    <h2 className="text-lg font-semibold text-slate-900 group-hover:text-brand-700">{m.name}</h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{m.short}</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {m.capabilities.slice(0, 3).map((c) => (
                        <li key={c.title} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">{c.title}</li>
                      ))}
                    </ul>
                  </div>
                  <Icon name="arrow" className="mt-1 hidden h-5 w-5 text-slate-400 group-hover:text-brand-600 sm:block" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
