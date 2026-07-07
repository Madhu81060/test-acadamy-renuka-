import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/site/SiteLayout";
import { CTASection } from "@/components/site/CTASection";
import { Award, ShieldCheck, BadgeCheck } from "lucide-react";

export const Route = createFileRoute("/certifications")({
  head: () => ({
    meta: [
      { title: "Certifications — Government & Industry Recognised | Harikon's Ampere Academy" },
      { name: "description", content: "Earn industry and government-recognised certifications from Harikon's Ampere Academy — valid across hiring partners and corporate firms." },
      { property: "og:title", content: "Certifications at Harikon's Ampere Academy" },
      { property: "og:description", content: "Government and industry recognised credentials." },
      { property: "og:url", content: "/certifications" },
    ],
    links: [{ rel: "canonical", href: "/certifications" }],
  }),
  component: CertificationsPage,
});

const certs = [
  { name: "NSDC Aligned", body: "National Skill Development Corporation", desc: "Curriculum aligned to national skill development standards." },
  { name: "Skill India Approved", body: "Ministry of Skill Development", desc: "Mapped to national occupational standards for electrical trades." },
  { name: "ISO 9001:2015", body: "Quality management certified institute", desc: "Recognised training quality and processes." },
  { name: "Industry Recognised Internship", body: "Certified hands-on internship programs", desc: "Every completed internship earns an industry-recognised certificate." },
  { name: "Autodesk Aligned", body: "AutoCAD Electrical training coverage", desc: "Prepare for industry-standard electrical design credentials." },
  { name: "Solar & EV Training", body: "Rooftop PV and EV charging installation", desc: "Practical certificates for high-growth clean-energy roles." },
];

function CertificationsPage() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Certifications"
        title={<>Credentials that <span className="text-primary">open doors</span>.</>}
        description="Our certifications are recognised by leading electrical industry bodies and align with national skill development standards."
      />

      <section className="py-20">
        <div className="container-page grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certs.map((c, i) => {
            const Icon = [Award, ShieldCheck, BadgeCheck][i % 3];
            return (
              <div key={c.name} className="bg-card border border-border rounded-2xl p-7 hover:border-primary hover:shadow-elevated transition-all">
                <div className="size-14 rounded-2xl bg-gradient-to-br from-primary to-accent text-primary-foreground grid place-items-center mb-5">
                  <Icon size={26} />
                </div>
                <h3 className="font-display text-lg font-bold mb-1">{c.name}</h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-3">{c.body}</p>
                <p className="text-sm text-muted-foreground">{c.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <CTASection />
    </SiteLayout>
  );
}
