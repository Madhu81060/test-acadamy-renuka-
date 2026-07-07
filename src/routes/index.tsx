import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { CTASection } from "@/components/site/CTASection";
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  GraduationCap,
  Briefcase,
  Award,
  Users,
  Zap,
  Sun,
  Cpu,
  PlugZap,
  Star,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";
import heroImg from "@/assets/hero.jpg";
import electricalImg from "@/assets/course-electrical.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Harikon's Ampere Academy — Industry-Focused Electrical Training & Internships" },
      { name: "description", content: "Practical Electrical training and internships — House Wiring, Industrial Maintenance, Solar, EV and PLC/SCADA Automation. Open to 10th, Intermediate, ITI, Diploma & B.Tech students." },
      { property: "og:title", content: "Harikon's Ampere Academy — Build Your Career in Electrical Engineering" },
      { property: "og:description", content: "Hands-on electrical training with live labs, internships, certifications and placement assistance." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

const specialisations = [
  { icon: PlugZap, title: "House & Commercial Wiring", desc: "Domestic, commercial and appliance wiring with real installations.", img: electricalImg, tags: ["Wiring", "Appliances", "Safety"] },
  { icon: Zap, title: "Industrial Maintenance", desc: "Motor rewinding, panel wiring, testing & commissioning on live setups.", img: electricalImg, tags: ["Motors", "Panels", "Testing"] },
  { icon: Sun, title: "Solar & EV Technology", desc: "Rooftop PV installation, solar design and EV charging station setup.", img: electricalImg, tags: ["Solar PV", "EV", "PVsyst"] },
  { icon: Cpu, title: "PLC / SCADA Automation", desc: "Industrial automation with PLC programming, SCADA, HMI and VFD.", img: electricalImg, tags: ["PLC", "SCADA", "VFD"] },
];

const features = [
  { icon: Sparkles, title: "2-Day Free Demo", desc: "Experience our training risk-free before enrolling." },
  { icon: GraduationCap, title: "Open to All Students", desc: "10th pass, Intermediate, ITI, Diploma and B.Tech — all welcome." },
  { icon: Briefcase, title: "Live Labs & Internships", desc: "Practical training on real electrical equipment and site visits." },
  { icon: Award, title: "Recognised Certifications", desc: "Industry-recognised certificates for every completed program." },
  { icon: Users, title: "Resume + Mock Interviews", desc: "Personal coaching for resume building and interview prep." },
  { icon: CheckCircle2, title: "Placement Assistance", desc: "Dedicated cell connecting you with electrical industry hiring partners." },
];

const faqs = [
  { q: "Who can join Harikon's Ampere Academy courses?", a: "Our programs are open to 10th pass students, Intermediate students, ITI trainees, Diploma holders, B.Tech graduates and working professionals. Each course lists its own eligibility." },
  { q: "What is included in the 2-day free demo class?", a: "You get full access to two live sessions with the actual trainer, a tour of our electrical labs, and a one-on-one career consultation — no commitment required." },
  { q: "Are the certifications industry recognised?", a: "Yes. Every completed program earns an industry-recognised certificate valued by electrical contractors, industrial employers and solar/EV companies." },
  { q: "Do you offer internships alongside courses?", a: "Yes. We run 20+ short and long-format electrical internships — from house wiring to industrial automation — with hands-on lab work and certificates." },
  { q: "What is the typical batch size and duration?", a: "Batches are limited for personalised attention. Course duration ranges from 7 days (short-term) to 120 days (advanced industrial) depending on the program." },
];

function HomePage() {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative pt-12 pb-24 overflow-hidden">
        <div className="absolute top-20 -left-32 size-96 bg-primary/10 rounded-full blur-3xl" aria-hidden />
        <div className="absolute bottom-0 -right-32 size-96 bg-accent/10 rounded-full blur-3xl" aria-hidden />
        <div className="container-page grid lg:grid-cols-2 gap-12 items-center relative">
          <div className="animate-fade-up">
            <span className="eyebrow mb-6">
              <span className="size-2 rounded-full bg-accent animate-pulse" />
              Enrollments Open · New Electrical Batch Starts Soon
            </span>
            <h1 className="font-display text-5xl lg:text-7xl font-extrabold leading-[1.05] mb-6">
              Build your future in <span className="text-primary">Electrical</span> Engineering.
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl">
              Hands-on electrical training — wiring, industrial maintenance, solar, EV and automation. Open to 10th, Intermediate, ITI, Diploma and B.Tech students, with live labs, certifications and placement assistance.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="btn-primary">
                Book Free Demo <ArrowRight size={18} />
              </Link>
              <Link to="/courses" className="btn-outline">Explore Courses</Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
              <span className="eyebrow !bg-primary/10 !text-primary">10th / Intermediate</span>
              <span className="eyebrow !bg-primary/10 !text-primary">ITI / Diploma</span>
              <span className="eyebrow !bg-primary/10 !text-primary">B.Tech / Graduates</span>
            </div>
          </div>

          <div className="relative animate-fade-up">
            <div className="absolute -top-8 -right-8 size-32 bg-accent/20 rounded-full blur-2xl" aria-hidden />
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-elevated">
              <img src={heroImg} alt="Electrical training at Harikon's Ampere Academy" width={1200} height={1500} className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-background border border-border rounded-2xl p-5 shadow-elevated animate-float-soft max-w-[220px]">
              <div className="flex items-center gap-3">
                <div className="size-12 rounded-xl bg-accent/15 text-accent grid place-items-center">
                  <Award size={22} />
                </div>
                <div>
                  <div className="text-lg font-display font-extrabold">Placement</div>
                  <div className="text-xs text-muted-foreground">Assistance included</div>
                </div>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 bg-background border border-border rounded-2xl p-4 shadow-elevated hidden md:block">
              <div className="flex items-center gap-2 text-sm font-bold">
                <Star className="size-4 text-accent fill-accent" />
                Learning by Doing
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specialisations */}
      <section className="py-24">
        <div className="container-page">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="eyebrow mb-5">Specialisations</span>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold mb-4">Our core electrical programs</h2>
            <p className="text-muted-foreground">From foundation wiring to advanced industrial automation — every program is hands-on and mentor-led.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {specialisations.map((c) => (
              <div key={c.title} className="group rounded-2xl bg-card border border-border overflow-hidden hover:border-primary hover:shadow-elevated transition-all">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={c.img} alt={c.title} width={800} height={600} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <div className="size-11 bg-primary/10 text-primary rounded-xl grid place-items-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <c.icon size={20} />
                  </div>
                  <h3 className="font-display text-lg font-bold mb-2">{c.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{c.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {c.tags.map((t) => (
                      <span key={t} className="text-xs font-semibold bg-muted text-muted-foreground px-2 py-1 rounded">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/courses" className="btn-outline">View all courses <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="py-24 bg-brand-ink text-primary-foreground relative overflow-hidden">
        <div className="absolute top-0 right-0 size-96 bg-primary/30 rounded-full blur-3xl" aria-hidden />
        <div className="absolute bottom-0 left-0 size-80 bg-accent/15 rounded-full blur-3xl" aria-hidden />
        <div className="container-page relative">
          <div className="grid lg:grid-cols-3 gap-12">
            <div>
              <span className="eyebrow mb-5 !bg-primary-foreground/10 !text-primary-foreground">Why Us</span>
              <h2 className="font-display text-4xl font-extrabold mb-6">Why Harikon's Ampere Academy?</h2>
              <p className="text-primary-foreground/70 mb-8">
                We don't just teach courses — we build careers with a curriculum that evolves with the electrical industry.
              </p>
              <Link to="/courses" className="text-accent font-bold flex items-center gap-2 underline underline-offset-8 hover:gap-3 transition-all">
                Explore our courses <ArrowRight size={18} />
              </Link>
            </div>
            <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
              {features.map((f, i) => (
                <div key={f.title} className="bg-primary-foreground/5 border border-primary-foreground/10 rounded-2xl p-6 hover:bg-primary-foreground/10 transition-colors">
                  <div className="flex items-center justify-between mb-4">
                    <div className="size-11 rounded-xl bg-accent text-accent-foreground grid place-items-center">
                      <f.icon size={20} />
                    </div>
                    <span className="font-display font-extrabold text-primary-foreground/30 text-2xl">0{i + 1}</span>
                  </div>
                  <h4 className="font-display text-lg font-bold mb-2">{f.title}</h4>
                  <p className="text-sm text-primary-foreground/65">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-brand-surface">
        <div className="container-page max-w-3xl">
          <div className="text-center mb-12">
            <span className="eyebrow mb-5">FAQ</span>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold">Common questions</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <FAQItem key={i} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </SiteLayout>
  );
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-background border border-border rounded-2xl overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between gap-4 p-5 text-left font-bold hover:text-primary transition-colors"
      >
        <span>{q}</span>
        <ChevronDown size={20} className={`shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="px-5 pb-5 text-muted-foreground text-sm leading-relaxed">{a}</div>}
    </div>
  );
}
