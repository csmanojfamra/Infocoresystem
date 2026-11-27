import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { CheckList, CtaBand, Faq, IconBadge, PageHero, SectionHeading } from "@/components/ui";
import { modules } from "@/lib/content";

type Props = { params: { slug: string } };

export const dynamicParams = false;
export function generateStaticParams() {
  return modules.map((m) => ({ slug: m.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const m = modules.find((x) => x.slug === params.slug);
  if (!m) return {};
  return {
    title: m.title,
    description: m.metaDescription,
    alternates: { canonical: `/modules/${m.slug}` },
    openGraph: { title: m.title, description: m.metaDescription, url: `/modules/${m.slug}` },
  };
}

export default function ModulePage({ params }: Props) {
  const m = modules.find((x) => x.slug === params.slug);
  if (!m) notFound();
  const related = modules.filter((x) => x.slug !== m.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={m.name}
        title={m.title}
        intro={m.intro}
        crumbs={[
          { name: "Modules", href: "/modules" },
          { name: m.name, href: `/modules/${m.slug}` },
        ]}
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/contact" className="btn-primary">Book a demo of this module</Link>
          <Link href="/pricing" className="btn-secondary">View pricing</Link>
        </div>
      </PageHero>

      <section className="py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading title={`Key capabilities`} intro={`What you get with the ${m.name} module.`} />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {m.capabilities.map((c) => (
              <li key={c.title} className="card">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-accent-50 text-accent-700">
                  <Icon name="check" className="h-4 w-4" />
                </span>
                <h3 className="mt-4 font-semibold text-slate-900">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:items-center">
          <SectionHeading center={false} eyebrow="Outcomes" title="What changes for your society" />
          <CheckList items={[...m.benefits, "Integrated with real-time accounting", "Covered by daily encrypted backups"]} />
        </div>
      </section>

      {m.faqs.length > 0 && (
        <section className="py-16 sm:py-20">
          <div className="container-x">
            <h2 className="mb-10 text-center text-3xl font-bold tracking-tight text-slate-900">{m.name} — FAQs</h2>
            <Faq items={m.faqs} />
          </div>
        </section>
      )}

      <section className="border-t border-slate-200 py-16">
        <div className="container-x">
          <h2 className="text-xl font-bold text-slate-900">Related modules</h2>
          <ul className="mt-6 grid gap-5 sm:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/modules/${r.slug}`} className="card group flex h-full flex-col">
                  <IconBadge name={r.icon} />
                  <h3 className="mt-3 font-semibold text-slate-900 group-hover:text-brand-700">{r.name}</h3>
                  <p className="mt-1.5 text-sm text-slate-600">{r.short}</p>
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
