import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a Free Demo – Contact Us",
  description:
    "Book a free 30-minute demo of Infotech Core System credit co-operative society software. Call, WhatsApp or send us your requirements.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Book your free demo"
        intro="Tell us a little about your society and we'll schedule a 30-minute walkthrough of the modules that matter to you."
        crumbs={[{ name: "Contact", href: "/contact" }]}
      />
      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <ContactForm />
          </div>
          <aside className="space-y-4 lg:col-span-2">
            {[
              { icon: "call" as const, k: "Mobile", v: site.phone, href: site.phoneHref },
              { icon: "call" as const, k: "Office landline", v: site.landline, href: site.landlineHref },
              { icon: "message" as const, k: "WhatsApp", v: "Chat with our team", href: `https://wa.me/${site.whatsapp}` },
              { icon: "mail" as const, k: "Email", v: site.email, href: `mailto:${site.email}` },
              { icon: "home" as const, k: "Office address", v: site.addressText },
              { icon: "clock" as const, k: "Support hours", v: "Mon–Sat, 9:30 AM – 6:30 PM IST" },
            ].map((c) => {
              const inner = (
                <>
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                    <Icon name={c.icon} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-slate-500">{c.k}</span>
                    <span className="block break-words font-semibold text-slate-900">{c.v}</span>
                  </span>
                </>
              );
              return c.href ? (
                <a key={c.k} href={c.href} className="card flex items-center gap-4 p-5">{inner}</a>
              ) : (
                <div key={c.k} className="card flex items-center gap-4 p-5">{inner}</div>
              );
            })}
          </aside>
        </div>
      </section>
    </>
  );
}
