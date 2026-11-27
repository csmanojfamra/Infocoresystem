import type { Metadata } from "next";
import { Icon, type IconName } from "@/components/Icon";
import { CtaBand, IconBadge, PageHero, SectionHeading } from "@/components/ui";
import { featureHighlights } from "@/lib/content";

export const metadata: Metadata = {
  title: "Features – Cloud, Security, Mobile Apps, SMS & UPI for Credit Societies",
  description:
    "Cloud hosting, bank-grade security, maker-checker, audit trail, agent and member mobile apps, SMS/WhatsApp alerts, UPI & e-NACH integrations and 200+ reports for credit co-operative societies.",
  alternates: { canonical: "/features" },
};

const security: { icon: IconName; title: string; text: string }[] = [
  { icon: "lock", title: "Encryption everywhere", text: "TLS encryption in transit and encrypted databases at rest." },
  { icon: "shield", title: "Two-factor login & IP rules", text: "OTP-based login and optional branch IP whitelisting." },
  { icon: "users", title: "Role-based access", text: "Granular rights for every role, from cashier to auditor." },
  { icon: "repeat", title: "Maker-checker", text: "Dual authorisation for high-value and sensitive operations." },
  { icon: "book", title: "Complete audit trail", text: "Every create, edit and approval is logged and searchable." },
  { icon: "server", title: "Indian data centres", text: "Hosted in India with daily backups and disaster recovery." },
];

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow="Features"
        title="Everything a modern credit society needs — in the cloud"
        intro="Infotech Core System combines core banking, mobile apps, digital payments and compliance reporting so your society can serve members faster and stay audit-ready."
        crumbs={[{ name: "Features", href: "/features" }]}
      />
      <section className="py-16 sm:py-20">
        <div className="container-x">
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featureHighlights.map((f) => (
              <li key={f.title} className="card">
                <IconBadge name={f.icon} />
                <h2 className="mt-4 font-semibold text-slate-900">{f.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="security" className="bg-slate-50 py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Security" title="Your members' money deserves bank-grade protection" />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {security.map((s) => (
              <li key={s.title} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-6">
                <span className="text-brand-600"><Icon name={s.icon} className="h-6 w-6" /></span>
                <div>
                  <h3 className="font-semibold text-slate-900">{s.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{s.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Comparison" title="Cloud SaaS vs. traditional desktop software" />
          <div className="mx-auto mt-10 max-w-4xl overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full min-w-[540px] text-left text-sm">
              <caption className="sr-only">Comparison of Infotech Core System with desktop credit society software</caption>
              <thead className="bg-slate-50 text-slate-900">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Capability</th>
                  <th scope="col" className="px-4 py-3 font-semibold text-brand-700">Infotech Core System</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Desktop software</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {[
                  ["Server & hardware cost", "None", "Server PC, UPS, maintenance"],
                  ["Backups", "Automatic, daily, off-site", "Manual, often forgotten"],
                  ["Multi-branch access", "Real-time, any-branch", "Data sync or separate databases"],
                  ["Updates", "Automatic, no downtime", "Manual installs per PC"],
                  ["Agent & member apps", "Included", "Rare or extra cost"],
                  ["Access for directors", "Secure login from anywhere", "Only at the office"],
                ].map(([k, a, b]) => (
                  <tr key={k}>
                    <th scope="row" className="px-4 py-3 font-medium text-slate-900">{k}</th>
                    <td className="px-4 py-3 text-slate-700">{a}</td>
                    <td className="px-4 py-3 text-slate-500">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
