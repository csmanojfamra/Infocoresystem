import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects information submitted through this website.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" intro="How we handle information you share with us through this website." crumbs={[{ name: "Privacy Policy", href: "/privacy-policy" }]} />
      <section className="py-14">
        <div className="container-x max-w-3xl space-y-6 leading-relaxed text-slate-700">
          <p>When you request a demo or contact us, we collect the details you provide — such as your name, society name, phone number, email and message — only to respond to your enquiry and share information about our services.</p>
          <p>We do not sell or rent your personal information. Data processed for our customers within the software is governed by the customer agreement and is stored on secure servers in India.</p>
          <p>You may ask us to update or delete your enquiry details at any time by writing to <a className="text-brand-700 underline" href={`mailto:${site.email}`}>{site.email}</a>.</p>
          <p className="text-sm text-slate-500">This policy is a summary and should be reviewed by your legal advisor before publication.</p>
        </div>
      </section>
    </>
  );
}
