import type { Metadata } from "next";
import { CheckList, CtaBand, IconBadge, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "About Us – Technology for India's Credit Co-operatives",
  description:
    "Infotech Core System builds cloud core banking software for credit co-operative societies, helping them serve members with the speed and security of a modern bank.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Technology that strengthens India's co-operative movement"
        intro="Credit co-operative societies bring savings and credit to millions of families. We build the software that lets them do it with the speed, transparency and security of a modern bank."
        crumbs={[{ name: "About", href: "/about" }]}
      />
      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div className="space-y-5 text-lg leading-relaxed text-slate-600">
            <h2 className="text-2xl font-bold text-slate-900">Our mission</h2>
            <p>
              Many societies still run on paper registers, spreadsheets or ageing desktop software. That means manual
              interest calculations, risky backups, slow audits and limited visibility for the board.
            </p>
            <p>
              Infotech Core System replaces all of that with one cloud platform designed around how co-operatives
              actually work — bye-law driven products, share capital, dividends, field agents and registrar reporting.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              { icon: "users" as const, t: "Member first", d: "Every feature is judged by how it improves service to members." },
              { icon: "shield" as const, t: "Trust & security", d: "We treat society data with the care of a bank." },
              { icon: "zap" as const, t: "Simplicity", d: "Software that counter staff learn in a day." },
              { icon: "heart" as const, t: "Partnership", d: "We stay with you long after go-live." },
            ].map((v) => (
              <div key={v.t} className="card">
                <IconBadge name={v.icon} />
                <h3 className="mt-4 font-semibold text-slate-900">{v.t}</h3>
                <p className="mt-1.5 text-sm text-slate-600">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:items-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">What every customer gets</h2>
          <CheckList
            items={[
              "A dedicated onboarding specialist",
              "Configuration to your bye-laws and products",
              "Free migration of existing data",
              "Online training for every staff role",
              "Phone & WhatsApp support in English and Hindi",
              "Continuous updates at no extra cost",
            ]}
          />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
