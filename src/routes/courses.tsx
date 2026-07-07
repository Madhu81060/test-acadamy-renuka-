import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/site/SiteLayout";
import { CTASection } from "@/components/site/CTASection";
import { Zap, Clock, GraduationCap, IndianRupee, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: "Electrical Courses — Foundation to Advanced Automation | Harikon's Ampere Academy" },
      { name: "description", content: "Industry-focused Electrical training — Foundation, Industrial Maintenance, Solar, EV, PLC/SCADA Automation and more. Open to 10th, Intermediate, ITI, Diploma & B.Tech students." },
      { property: "og:title", content: "Electrical Courses at Harikon's Ampere Academy" },
      { property: "og:description", content: "Beginner to Advanced electrical programs with hands-on labs and placement support." },
      { property: "og:url", content: "/courses" },
    ],
    links: [{ rel: "canonical", href: "/courses" }],
  }),
  component: CoursesPage,
});

type Course = {
  name: string;
  level: string;
  duration: string;
  eligibility: string;
  fee: string;
  placement: string;
};

const groups: { title: string; blurb: string; items: Course[] }[] = [
  {
    title: "Beginner Programs",
    blurb: "Perfect for 10th pass, Intermediate students, ITI trainees and freshers stepping into the electrical trade.",
    items: [
      { name: "Foundation in Electrical Engineering", level: "Beginner", duration: "30 Days", eligibility: "10th / Intermediate / ITI / Diploma / B.Tech", fee: "4,999", placement: "Yes" },
      { name: "Domestic & Commercial Electrical Wiring", level: "Beginner", duration: "45 Days", eligibility: "10th & Above (Intermediate / ITI welcome)", fee: "6,999", placement: "Yes" },
      { name: "Industrial Electrical Technician", level: "Beginner to Intermediate", duration: "60 Days", eligibility: "Intermediate / ITI / Diploma / B.Tech", fee: "9,999", placement: "Yes" },
    ],
  },
  {
    title: "Intermediate Programs",
    blurb: "Deep-dive practical training for Intermediate, ITI and Diploma students ready for the industry floor.",
    items: [
      { name: "Industrial Maintenance Technician", level: "Intermediate", duration: "60 Days", eligibility: "Intermediate / ITI / Diploma", fee: "11,999", placement: "Yes" },
      { name: "Electrical Panel Design & Control Wiring", level: "Intermediate", duration: "45 Days", eligibility: "Intermediate / ITI / Diploma / B.Tech", fee: "12,999", placement: "Yes" },
      { name: "Motor Rewinding & Troubleshooting", level: "Intermediate", duration: "30 Days", eligibility: "Intermediate / ITI / Diploma", fee: "14,999", placement: "Yes" },
      { name: "Electrical Testing & Commissioning", level: "Intermediate", duration: "45 Days", eligibility: "Diploma / B.Tech", fee: "12,999", placement: "Yes" },
      { name: "Solar PV Installation & Maintenance", level: "Intermediate", duration: "45 Days", eligibility: "ITI / Diploma / Graduates", fee: "14,999", placement: "Yes" },
      { name: "Home Appliances Repair & Maintenance", level: "Intermediate", duration: "30 Days", eligibility: "10th / Intermediate / ITI / Diploma / Graduates", fee: "12,999", placement: "Yes" },
      { name: "Electric Vehicle (EV) Service Technician", level: "Intermediate", duration: "45 Days", eligibility: "ITI / Diploma / Graduates", fee: "14,999", placement: "Yes" },
      { name: "Industrial Instrumentation Basics", level: "Intermediate", duration: "45 Days", eligibility: "Diploma / B.Tech", fee: "14,999", placement: "Yes" },
      { name: "Electrical Design using AutoCAD", level: "Intermediate", duration: "45 Days", eligibility: "Diploma / B.Tech", fee: "11,999", placement: "Yes" },
    ],
  },
  {
    title: "Advanced Programs",
    blurb: "Automation and design specialisations for Diploma and Engineering graduates chasing high-value roles.",
    items: [
      { name: "PLC Programming & Industrial Automation", level: "Advanced", duration: "60 Days", eligibility: "Diploma / B.Tech", fee: "24,999", placement: "Yes" },
      { name: "SCADA & HMI Systems", level: "Advanced", duration: "45 Days", eligibility: "PLC Knowledge Preferred", fee: "19,999", placement: "Yes" },
      { name: "Industrial Automation (PLC + SCADA + VFD)", level: "Advanced", duration: "90 Days", eligibility: "Diploma / B.Tech", fee: "39,999", placement: "Yes" },
      { name: "Solar Design using PVsyst & AutoCAD", level: "Advanced", duration: "45 Days", eligibility: "Diploma / Engineers", fee: "18,999", placement: "Yes" },
    ],
  },
  {
    title: "Short-Term & Workshops",
    blurb: "Certificate modules and career-readiness workshops for students, job seekers and working professionals.",
    items: [
      { name: "Industrial Safety & Electrical Safety (LOTO)", level: "Short-Term", duration: "7 Days", eligibility: "All Candidates", fee: "3,999", placement: "Certificate" },
      { name: "Soft Skills & Interview Mastery", level: "Short-Term", duration: "15 Days", eligibility: "Students & Job Seekers", fee: "On request", placement: "Included" },
      { name: "Resume Building & Career Development", level: "Workshop", duration: "2 Days", eligibility: "Students & Job Seekers", fee: "On request", placement: "Included" },
    ],
  },
  {
    title: "Corporate & Industry Programs",
    blurb: "On-site training and customised skill development for factories, contractors and industrial teams.",
    items: [
      { name: "Corporate Electrical Safety Training", level: "Professional", duration: "2–5 Days", eligibility: "Industries", fee: "Custom Quote", placement: "N/A" },
      { name: "Customized Industrial Skill Programs", level: "Professional", duration: "1–12 Weeks", eligibility: "Corporate Clients", fee: "Custom Quote", placement: "N/A" },
    ],
  },
];

function CoursesPage() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Courses"
        title={<>Electrical programs that get you <span className="text-primary">job-ready</span>.</>}
        description="From house wiring fundamentals to industrial automation — every program is hands-on, mentor-led and open to 10th, Intermediate, ITI, Diploma and Engineering students."
      />

      <section className="py-16">
        <div className="container-page space-y-16">
          {groups.map((g) => (
            <div key={g.title}>
              <div className="flex items-end justify-between flex-wrap gap-4 mb-6">
                <div>
                  <span className="eyebrow mb-3">{g.title}</span>
                  <h2 className="font-display text-2xl md:text-3xl font-extrabold max-w-2xl">{g.blurb}</h2>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-5">
                {g.items.map((c) => (
                  <div key={c.name} className="bg-card border border-border rounded-2xl p-6 hover:border-primary hover:shadow-elevated transition-all flex flex-col">
                    <div className="flex items-start gap-3 mb-4">
                      <div className="size-11 rounded-xl bg-primary/10 text-primary grid place-items-center shrink-0">
                        <Zap size={20} />
                      </div>
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-accent">{c.level}</span>
                        <h3 className="font-display text-lg font-bold leading-tight">{c.name}</h3>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm mb-5">
                      <Meta icon={Clock} label="Duration" value={c.duration} />
                      <Meta icon={IndianRupee} label="Fee (₹)" value={c.fee} />
                      <Meta icon={GraduationCap} label="Eligibility" value={c.eligibility} full />
                      <Meta icon={CheckCircle2} label="Placement" value={c.placement} />
                    </div>
                    <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-border">
                      <Link to="/contact" className="btn-primary !py-2.5 !text-xs">Book Free Demo</Link>
                      <Link to="/apply" className="btn-outline !py-2.5 !text-xs">Apply Now</Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTASection />
    </SiteLayout>
  );
}

function Meta({ icon: Icon, label, value, full }: { icon: typeof Clock; label: string; value: string; full?: boolean }) {
  return (
    <div className={`flex items-start gap-2 ${full ? "sm:col-span-2" : ""}`}>
      <Icon size={15} className="text-primary mt-0.5 shrink-0" />
      <div>
        <div className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold">{label}</div>
        <div className="text-sm font-semibold text-foreground">{value}</div>
      </div>
    </div>
  );
}
