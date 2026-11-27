import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand, IconBadge, PageHero, SectionHeading } from "@/components/ui";
import { modules, solutions } from "@/lib/content";

type Props = { params: { slug: string } };

export const dynamicParams = false;
export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const s = solutions.find((x) => x.slug === params.slug);
  if (!s) return {};
  return {
    title: s.title,
    description: s.metaDescription,
    alternates: { canonical: `/solutions/${s.slug}` },
    openGraph: { title: s.title, description: s.metaDescription, url: `/solutions/${s.slug}` },
  };
}

export default function SolutionPage({ params }: Props) {
  const s = solutions.find((x) => x.slug === params.slug);
  if (!s) notFound();
  const keyModules = s.keyModules.map((slug) => modules.find((m) => m.slug === slug)!).filter(Boolean);

  return (
    <>
      <PageHero
        eyebrow={s.name}
        title={s.title}
        intro={s.intro}
        crumbs={[
          { name: "Solutions", href: "/solutions" },
          { name: s.name, href: `/solutions/${s.slug}` },
        ]}
      >
        <div className="mt-8">
          <Link href="/contact" className="btn-primary">Book a free demo</Link>
        </div>
      </PageHero>

      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Common challenges</h2>
            <ul className="mt-6 space-y-3">
              {s.challenges.map((c) => (
                <li key={c} className="rounded-xl border border-rose-100 bg-rose-50/50 px-4 py-3 text-slate-700">{c}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">How Infotech Core System helps</h2>
            <ul className="mt-6 space-y-4">
              {s.howWeHelp.map((h) => (
                <li key={h.title} className="rounded-xl border border-accent-100 bg-accent-50/50 px-4 py-3">
                  <h3 className="font-semibold text-slate-900">{h.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{h.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading title="Recommended modules" />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {keyModules.map((m) => (
              <li key={m.slug}>
                <Link href={`/modules/${m.slug}`} className="card group flex h-full flex-col">
                  <IconBadge name={m.icon} />
                  <h3 className="mt-4 font-semibold text-slate-900 group-hover:text-brand-700">{m.name}</h3>
                  <p className="mt-2 text-sm text-slate-600">{m.short}</p>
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
