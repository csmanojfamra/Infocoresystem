import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { CtaBand, Faq, PageHero } from "@/components/ui";
import { plans } from "@/lib/content";

export const metadata: Metadata = {
  title: "Pricing – Credit Co-operative Society Software Plans",
  description:
    "Transparent pricing for credit co-operative society software. Starter, Growth and Enterprise plans with free data migration, training and support. Book a free demo.",
  alternates: { canonical: "/pricing" },
};

const pricingFaqs = [
  { q: "Is there a one-time setup fee?", a: "Setup, configuration and standard data migration are included in annual plans. Custom report development is quoted separately." },
  { q: "Are SMS charges included?", a: "SMS and WhatsApp messages are billed on actual usage through prepaid credits, at transparent per-message rates." },
  { q: "Can we switch plans later?", a: "Yes. You can upgrade at any time as you add branches or agents; the difference is charged on a pro-rata basis." },
  { q: "Do prices include GST?", a: "Prices shown are exclusive of GST, which is charged as applicable." },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Simple, transparent pricing for every credit society"
        intro="No server costs, no hidden charges. Data migration, training and updates are included."
        crumbs={[{ name: "Pricing", href: "/pricing" }]}
      />
      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-6 lg:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`relative flex flex-col rounded-3xl border bg-white p-7 sm:p-8 ${
                p.featured ? "border-brand-600 shadow-xl shadow-brand-600/10 ring-2 ring-brand-600" : "border-slate-200"
              }`}
            >
              {p.featured && (
                <span className="absolute -top-3 left-7 rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold text-white">Most popular</span>
              )}
              <h2 className="text-xl font-semibold text-slate-900">{p.name}</h2>
              <p className="mt-2 text-sm text-slate-600">{p.description}</p>
              <p className="mt-6">
                <span className="text-4xl font-bold tracking-tight text-slate-900">{p.price}</span>
                <span className="text-slate-500">{p.period}</span>
              </p>
              <p className="mt-1 text-xs text-slate-500">{p.note}</p>
              <ul className="mt-6 flex-1 space-y-3 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2.5 text-slate-700">
                    <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" /> {f}
                  </li>
                ))}
              </ul>
              <Link href="/contact" className={`mt-8 w-full ${p.featured ? "btn-primary" : "btn-secondary"}`}>
                {p.cta}
              </Link>
            </div>
          ))}
        </div>
        <p className="container-x mt-6 text-center text-xs text-slate-500">Prices exclusive of GST. Plan limits are indicative — contact us for a quote tailored to your society.</p>
      </section>
      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="container-x">
          <h2 className="mb-10 text-center text-3xl font-bold tracking-tight text-slate-900">Pricing FAQs</h2>
          <Faq items={pricingFaqs} />
        </div>
      </section>
      <CtaBand title="Not sure which plan fits?" text="Tell us your branches, members and agents — we'll recommend the right plan in one call." />
    </>
  );
}
