import type { Metadata } from "next";
import Link from "next/link";
import { DashboardMock } from "@/components/DashboardMock";
import { Icon } from "@/components/Icon";
import { CheckList, CtaBand, Faq, IconBadge, JsonLd, SectionHeading } from "@/components/ui";
import { faqs, featureHighlights, modules, plans, solutions, steps } from "@/lib/content";
import { absoluteUrl, site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
};

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white">
        <div className="bg-grid absolute inset-0 -z-10" aria-hidden="true" />
        <div className="container-x grid items-center gap-12 pb-16 pt-12 sm:pt-16 lg:grid-cols-2 lg:gap-16 lg:pb-24 lg:pt-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white px-3 py-1 text-xs font-semibold text-brand-700 shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-500" /> Cloud SaaS · Built for Indian co-operatives
            </p>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
              Credit co-operative society software that runs like a <span className="text-brand-600">modern bank</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">
              Members, shares, savings, FD, RD, daily deposits, loans, gold loans, accounting and registrar reports —
              in one secure cloud platform, with an offline-ready app for your collection agents.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="btn-primary px-6 py-3.5 text-base">
                Book a free demo <Icon name="arrow" className="h-4 w-4" />
              </Link>
              <Link href="/pricing" className="btn-secondary px-6 py-3.5 text-base">
                See pricing
              </Link>
            </div>
            <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-2 text-sm text-slate-600 sm:grid-cols-2">
              {["No servers or installation", "Go live in 7–15 days", "Free data migration", "Hindi & regional language UI"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Icon name="check" className="h-4 w-4 text-accent-600" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:pl-4">
            <DashboardMock />
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section aria-label="Platform highlights" className="border-y border-slate-200 bg-slate-50">
        <div className="container-x grid grid-cols-2 gap-6 py-8 text-center md:grid-cols-4">
          {[
            { v: "10+", k: "integrated modules" },
            { v: "200+", k: "MIS & statutory reports" },
            { v: "99.9%", k: "uptime target" },
            { v: "Daily", k: "encrypted backups" },
          ].map((s) => (
            <div key={s.k}>
              <p className="text-2xl font-bold text-slate-900 sm:text-3xl">{s.v}</p>
              <p className="mt-1 text-sm text-slate-500">{s.k}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROBLEM → SOLUTION */}
      <section className="py-16 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              center={false}
              eyebrow="Why societies switch"
              title="Registers, Excel and desktop software can't keep up"
              intro="Members now expect SMS alerts, instant receipts and quick loans. Auditors and registrars expect clean books. Legacy systems make both harder."
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { t: "Manual interest & errors", d: "Spreadsheet interest calculations lead to disputes and audit objections." },
              { t: "Cash leakage in the field", d: "Paper pigmy cards make it hard to verify what agents collected." },
              { t: "Server & backup worries", d: "Desktop software depends on one PC — a crash can mean lost data." },
              { t: "Slow reporting", d: "Registrar returns and board reports take days of manual compilation." },
            ].map((p) => (
              <div key={p.t} className="rounded-2xl border border-rose-100 bg-rose-50/50 p-5">
                <h3 className="font-semibold text-slate-900">{p.t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODULES */}
      <section className="bg-slate-50 py-16 sm:py-24" aria-labelledby="modules-heading">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Complete core banking</p>
            <h2 id="modules-heading" className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Every module your credit society needs
            </h2>
            <p className="mt-4 text-lg text-slate-600">Start with what you need today and switch on more modules as you grow.</p>
          </div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {modules.map((m) => (
              <li key={m.slug}>
                <Link href={`/modules/${m.slug}`} className="card group flex h-full flex-col">
                  <IconBadge name={m.icon} />
                  <h3 className="mt-4 font-semibold text-slate-900 group-hover:text-brand-700">{m.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{m.short}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-700">
                    Learn more <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* AGENT APP */}
      <section className="py-16 sm:py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <div className="mx-auto max-w-xs rounded-[2.2rem] border-[10px] border-slate-900 bg-slate-900 shadow-2xl">
              <div className="overflow-hidden rounded-[1.6rem] bg-white">
                <div className="bg-brand-600 px-5 pb-6 pt-8 text-white">
                  <p className="text-xs text-brand-100">Good morning, Ramesh</p>
                  <p className="mt-1 text-2xl font-bold">₹42,350</p>
                  <p className="text-xs text-brand-100">Collected today · 58 accounts</p>
                </div>
                <ul className="divide-y divide-slate-100 px-4 py-2 text-sm">
                  {[
                    ["Sunita Patil", "Daily deposit", "₹200"],
                    ["Mohd. Arif", "RD instalment", "₹1,000"],
                    ["Kavita Sharma", "Loan EMI", "₹2,450"],
                    ["Rajesh Verma", "Daily deposit", "₹500"],
                  ].map(([n, t, a]) => (
                    <li key={n} className="flex items-center justify-between py-3">
                      <span>
                        <span className="block font-medium text-slate-900">{n}</span>
                        <span className="text-xs text-slate-500">{t}</span>
                      </span>
                      <span className="font-semibold text-accent-700">{a}</span>
                    </li>
                  ))}
                </ul>
                <div className="px-4 pb-5">
                  <span className="block rounded-xl bg-accent-500 py-3 text-center text-sm font-semibold text-white">+ New collection</span>
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeading
              center={false}
              eyebrow="Daily deposit & pigmy app"
              title="Put a bank branch in every agent's pocket"
              intro="Our Android collection app records every rupee with time, GPS and an instant SMS receipt to the member — even where the network is weak."
            />
            <CheckList
              className="mt-8"
              items={[
                "Offline collection with automatic sync",
                "Instant SMS or Bluetooth-printed receipts",
                "Per-agent cash limits and GPS-tagged visits",
                "Automatic agent commission calculation",
                "Day-end settlement sheet for the branch",
              ]}
            />
            <Link href="/modules/daily-deposit-collection-app" className="btn-secondary mt-8">
              Explore the agent app <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-brand-950 py-16 text-white sm:py-24" aria-labelledby="features-heading">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent-400">Built for trust</p>
            <h2 id="features-heading" className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Bank-grade technology, co-operative-friendly price
            </h2>
          </div>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featureHighlights.map((f) => (
              <li key={f.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-accent-300">
                  <Icon name={f.icon} />
                </span>
                <h3 className="mt-4 font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section className="py-16 sm:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Who it's for" title="One platform, every type of credit society" />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {solutions.map((s) => (
              <li key={s.slug}>
                <Link href={`/solutions/${s.slug}`} className="card group flex h-full flex-col">
                  <IconBadge name={s.icon} tone="accent" />
                  <h3 className="mt-4 font-semibold text-slate-900 group-hover:text-brand-700">{s.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{s.short}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-slate-50 py-16 sm:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Onboarding" title="Live in as little as 7 days" intro="We do the heavy lifting so your staff can keep serving members." />
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="relative rounded-2xl border border-slate-200 bg-white p-6">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">{i + 1}</span>
                <h3 className="mt-4 font-semibold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* PRICING TEASER */}
      <section className="py-16 sm:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Transparent pricing" title="Simple plans. No hidden charges." intro="Pay per month, billed annually. Upgrade as you add branches and agents." />
          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
            {plans.map((p) => (
              <div key={p.name} className={`rounded-2xl border p-6 ${p.featured ? "border-brand-600 ring-2 ring-brand-600" : "border-slate-200"}`}>
                <h3 className="font-semibold text-slate-900">{p.name}</h3>
                <p className="mt-3">
                  <span className="text-3xl font-bold text-slate-900">{p.price}</span>
                  <span className="text-slate-500">{p.period}</span>
                </p>
                <p className="mt-1 text-xs text-slate-500">{p.note}</p>
                <p className="mt-3 text-sm text-slate-600">{p.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/pricing" className="btn-secondary">
              Compare plans <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 py-16 sm:py-24" aria-labelledby="faq-heading">
        <div className="container-x">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="eyebrow">FAQ</p>
            <h2 id="faq-heading" className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Questions societies ask us
            </h2>
          </div>
          <Faq items={faqs} />
        </div>
      </section>

      <CtaBand />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: site.name,
          applicationCategory: "FinanceApplication",
          applicationSubCategory: "Core banking software for credit co-operative societies",
          operatingSystem: "Web, Android",
          url: site.url,
          description: site.description,
          publisher: { "@id": absoluteUrl("/#organization") },
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "INR",
            lowPrice: "2499",
            offerCount: plans.length,
          },
          featureList: modules.map((m) => m.name).join(", "),
        }}
      />
    </>
  );
}
