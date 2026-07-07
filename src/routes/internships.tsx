import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/site/SiteLayout";
import { CTASection } from "@/components/site/CTASection";
import { Briefcase, Code2, ClipboardCheck, Award, Clock, GraduationCap, IndianRupee } from "lucide-react";

export const Route = createFileRoute("/internships")({
  head: () => ({
    meta: [
      { title: "Electrical Internships — Live Practical Training | Harikon's Ampere Academy" },
      { name: "description", content: "20+ hands-on electrical internships — wiring, motors, panels, solar, EV, PLC and industrial maintenance. Open to 10th, Intermediate, ITI, Diploma and B.Tech students." },
      { property: "og:title", content: "Electrical Internship Programs at Harikon's Ampere Academy" },
      { property: "og:description", content: "Certified, practical electrical internships with placement assistance." },
      { property: "og:url", content: "/internships" },
    ],
    links: [{ rel: "canonical", href: "/internships" }],
  }),
  component: InternshipsPage,
});

const steps = [
  { icon: ClipboardCheck, title: "Apply & Screen", desc: "Submit your application and complete a quick aptitude + skill check." },
  { icon: Code2, title: "Program Allocation", desc: "Get matched to an internship based on your stream (10th / Intermediate / ITI / Diploma / B.Tech)." },
  { icon: Briefcase, title: "Hands-on Execution", desc: "Work in our live electrical labs and site visits with a mentor." },
  { icon: Award, title: "Certificate", desc: "Receive an industry-recognised internship certificate and placement assistance." },
];

type Internship = {
  name: string;
  duration: string;
  eligibility: string;
  fee: string;
  placement: boolean;
};

const internships: Internship[] = [
  { name: "Electrical House Wiring & Installation", duration: "15 / 30 Days", eligibility: "10th / Intermediate / ITI / Diploma", fee: "2,999 / 4,999", placement: true },
  { name: "Residential & Commercial Electrical Wiring", duration: "30 Days", eligibility: "ITI / Diploma", fee: "5,999", placement: true },
  { name: "Home Appliances Installation, Repair & Maintenance", duration: "30 Days", eligibility: "10th / Intermediate & Above", fee: "5,999", placement: true },
  { name: "Ceiling Fan, Exhaust Fan & Water Pump Installation", duration: "15 Days", eligibility: "10th / Intermediate & Above", fee: "2,999", placement: true },
  { name: "Electrical Motor Rewinding & Maintenance", duration: "45 Days", eligibility: "ITI / Diploma", fee: "10,999", placement: true },
  { name: "Single Phase & Three Phase Motor Troubleshooting", duration: "30 Days", eligibility: "ITI / Diploma", fee: "6,999", placement: true },
  { name: "Transformer Assembly, Testing & Maintenance", duration: "45 Days", eligibility: "Diploma / B.Tech", fee: "9,999", placement: true },
  { name: "Industrial Electrical Maintenance", duration: "60 Days", eligibility: "ITI / Diploma", fee: "9,999", placement: true },
  { name: "Electrical Panel Wiring & Control Panel Assembly", duration: "45 Days", eligibility: "ITI / Diploma", fee: "9,999", placement: true },
  { name: "Motor Starter (DOL, Star-Delta, Soft Starter)", duration: "30 Days", eligibility: "ITI / Diploma", fee: "6,999", placement: true },
  { name: "Industrial Control Wiring & Troubleshooting", duration: "45 Days", eligibility: "Diploma / B.Tech", fee: "10,999", placement: true },
  { name: "Electrical Testing & Commissioning", duration: "45 Days", eligibility: "Diploma / B.Tech", fee: "10,999", placement: true },
  { name: "Solar PV Installation & Maintenance", duration: "45 Days", eligibility: "ITI / Diploma / Graduates", fee: "12,999", placement: true },
  { name: "Solar Rooftop Practical Internship", duration: "30 Days", eligibility: "Diploma / B.Tech", fee: "9,999", placement: true },
  { name: "Electric Vehicle (EV) Charging Station Installation", duration: "30 Days", eligibility: "ITI / Diploma", fee: "9,999", placement: true },
  { name: "Industrial Automation (PLC Basics)", duration: "45 Days", eligibility: "Diploma / B.Tech", fee: "14,999", placement: true },
  { name: "Industrial Safety & Electrical Safety", duration: "7 Days", eligibility: "All Candidates", fee: "2,499", placement: false },
  { name: "Maintenance Electrician Internship", duration: "60 Days", eligibility: "ITI Electrician", fee: "8,999", placement: true },
  { name: "Apprentice Industrial Technician Program", duration: "90 Days", eligibility: "ITI / Diploma", fee: "On request", placement: true },
  { name: "Advanced Industrial Internship (Electrical + Solar + Automation)", duration: "120 Days", eligibility: "Diploma / B.Tech", fee: "On request", placement: true },
];

function InternshipsPage() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Internships"
        title={<>Real labs. Real <span className="text-primary">industry exposure</span>.</>}
        description="Choose from 20+ hands-on electrical internships — from house wiring to industrial automation. Open to 10th, Intermediate, ITI, Diploma and Engineering students."
      />

      <section className="py-16">
        <div className="container-page">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <div key={s.title} className="relative bg-card border border-border rounded-2xl p-7 hover:border-primary hover:shadow-elevated transition-all">
                <span className="absolute top-4 right-5 font-display font-extrabold text-5xl text-muted opacity-70">0{i + 1}</span>
                <div className="size-12 rounded-xl bg-primary/10 text-primary grid place-items-center mb-5">
                  <s.icon size={22} />
                </div>
                <h3 className="font-display text-lg font-bold mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-brand-surface">
        <div className="container-page">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="eyebrow mb-5">Programs</span>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold">Available Internship Programs</h2>
            <p className="text-muted-foreground mt-3">
              Every internship includes hands-on practical training, live project exposure and an industry-recognised certificate.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {internships.map((it, i) => (
              <div key={it.name} className="bg-background border border-border rounded-2xl p-6 hover:border-primary hover:shadow-elevated transition-all flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-accent">Program {String(i + 1).padStart(2, "0")}</span>
                  {it.placement && <span className="text-[10px] font-bold uppercase tracking-wider bg-primary/10 text-primary px-2 py-1 rounded-full">Placement Assistance</span>}
                </div>
                <h3 className="font-display text-base font-bold mb-4 leading-snug">{it.name}</h3>
                <div className="space-y-2.5 text-sm mb-5 mt-auto pt-4 border-t border-border">
                  <Row icon={Clock} label="Duration" value={it.duration} />
                  <Row icon={GraduationCap} label="Eligibility" value={it.eligibility} />
                  <Row icon={IndianRupee} label="Fee (₹)" value={it.fee} />
                </div>
                <div className="flex gap-2">
                  <Link to="/apply" className="btn-primary !py-2.5 !text-xs flex-1 justify-center">Apply</Link>
                  <Link to="/contact" className="btn-outline !py-2.5 !text-xs flex-1 justify-center">Enquire</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </SiteLayout>
  );
}

function Row({ icon: Icon, label, value }: { icon: typeof Clock; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2">
      <Icon size={14} className="text-primary mt-0.5 shrink-0" />
      <div className="flex-1">
        <span className="text-muted-foreground">{label}: </span>
        <span className="font-semibold text-foreground">{value}</span>
      </div>
    </div>
  );
}
