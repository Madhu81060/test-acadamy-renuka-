import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/site/SiteLayout";
import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/apply")({
  head: () => ({
    meta: [
      { title: "Apply Now — Start Your Career | Harikon's Ampere Academy" },
      { name: "description", content: "Apply to Harikon's Ampere Academy and start your professional journey with industry-focused training and placement support." },
      { property: "og:title", content: "Apply Now — Harikon's Ampere Academy" },
      { property: "og:description", content: "Begin your enrolment journey." },
      { property: "og:url", content: "/apply" },
    ],
    links: [{ rel: "canonical", href: "/apply" }],
  }),
  component: ApplyPage,
});

function ApplyPage() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Apply Now"
        title={<>Start your <span className="text-primary">career journey</span> today.</>}
        description="Complete this short application and our admissions team will reach out within 24 hours."
      />

      <section className="py-20">
        <div className="container-page max-w-3xl">
          <div className="bg-card border border-border rounded-3xl p-8 lg:p-10 shadow-elevated">
            {sent ? (
              <div className="text-center py-12">
                <div className="size-16 mx-auto bg-accent/15 text-accent rounded-full grid place-items-center mb-5">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="font-display text-2xl font-extrabold mb-2">Application received</h3>
                <p className="text-muted-foreground">Welcome aboard. Our admissions team will confirm your seat within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-5">
                  <F label="Full name" name="name" required />
                  <F label="Date of birth" name="dob" type="date" required />
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <F label="Email" name="email" type="email" required />
                  <F label="Phone" name="phone" type="tel" required />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Preferred program <span className="text-accent">*</span></label>
                  <select name="program" required className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary">
                    <option>Foundation in Electrical Engineering</option>
                    <option>Domestic & Commercial Electrical Wiring</option>
                    <option>Industrial Electrical Technician</option>
                    <option>Industrial Maintenance Technician</option>
                    <option>Electrical Panel Design & Control Wiring</option>
                    <option>Motor Rewinding & Troubleshooting</option>
                    <option>Solar PV Installation & Maintenance</option>
                    <option>Electric Vehicle (EV) Service Technician</option>
                    <option>PLC Programming & Industrial Automation</option>
                    <option>SCADA & HMI Systems</option>
                    <option>Industrial Automation (PLC + SCADA + VFD)</option>
                    <option>Electrical Design using AutoCAD</option>
                    <option>Internship Program</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Highest qualification</label>
                  <input name="qualification" className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary" placeholder="e.g. 10th, Intermediate, ITI, Diploma, B.Tech EEE" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Why are you interested?</label>
                  <textarea name="motivation" rows={4} className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary" placeholder="Tell us about your goals..." />
                </div>
                <button type="submit" className="btn-accent w-full !py-4">Submit Application</button>
                <p className="text-xs text-muted-foreground text-center">
                  By applying, you agree to be contacted by our admissions team. No spam — just career guidance.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function F({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="block text-sm font-semibold mb-2">{label}{required && <span className="text-accent"> *</span>}</label>
      <input name={name} type={type} required={required} className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary" />
    </div>
  );
}
