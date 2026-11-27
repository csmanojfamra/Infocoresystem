import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, IconBadge, PageHero } from "@/components/ui";
import { solutions } from "@/lib/content";

export const metadata: Metadata = {
  title: "Solutions for Multi-State, Urban, Employees' & Thrift Credit Societies",
  description:
    "Credit society software tailored for multi-state credit co-operative societies, urban and rural credit societies, employees' credit societies and thrift / mahila credit groups.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Built for every kind of credit co-operative society"
        intro="Different societies, different rules. Infotech Core System is configured to match your registration type, bye-laws and way of working."
        crumbs={[{ name: "Solutions", href: "/solutions" }]}
      />
      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {solutions.map((s) => (
            <Link key={s.slug} href={`/solutions/${s.slug}`} className="card group">
              <IconBadge name={s.icon} tone="accent" />
              <h2 className="mt-4 text-xl font-semibold text-slate-900 group-hover:text-brand-700">{s.name}</h2>
              <p className="mt-2 text-slate-600">{s.intro}</p>
              <span className="mt-4 inline-block text-sm font-medium text-brand-700">See how it works →</span>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
