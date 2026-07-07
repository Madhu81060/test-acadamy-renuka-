import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/site/SiteLayout";
import { useState, type FormEvent } from "react";
import { Mail, Phone, MapPin, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Book a Free Demo | Harikon's Ampere Academy" },
      { name: "description", content: "Get in touch with Harikon's Ampere Academy or book your 2-day free demo class. Phone, email, and contact form available." },
      { property: "og:title", content: "Contact Harikon's Ampere Academy" },
      { property: "og:description", content: "Reach out or book your free demo class." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Contact"
        title={<>Let's talk about your <span className="text-primary">career</span>.</>}
        description="Book your 2-day free demo, ask about courses, or get help with placements. We respond within 24 hours."
      />

      <section className="py-20">
        <div className="container-page grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-6">
            <ContactCard icon={MapPin} title="Visit our campus" lines={["M6Q3+FX5, Gajuwaka", "Visakhapatnam, Andhra Pradesh 530026"]} href="https://maps.app.goo.gl/h2UeNGY2bgK25JZp9" />
            <ContactCard icon={Phone} title="Call us" lines={["+91 86392 90066", "Mon–Sat, 9am–7pm"]} href="tel:8639290066" />
            <ContactCard icon={Mail} title="Email us" lines={["ampereacadamy@gmail.com"]} href="mailto:ampereacadamy@gmail.com" />
          </div>

          <div className="lg:col-span-3 bg-card border border-border rounded-3xl p-8 lg:p-10 shadow-elevated">
            {sent ? (
              <div className="text-center py-12">
                <div className="size-16 mx-auto bg-accent/15 text-accent rounded-full grid place-items-center mb-5">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="font-display text-2xl font-extrabold mb-2">Thank you!</h3>
                <p className="text-muted-foreground">Our team will reach out within 24 hours to confirm your slot.</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5">
                <h2 className="font-display text-2xl font-extrabold mb-4">Book your free demo</h2>
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Full name" name="name" required />
                  <Field label="Phone" name="phone" type="tel" required />
                </div>
                <Field label="Email" name="email" type="email" required />
                <div>
                  <label className="block text-sm font-semibold mb-2">Interested in</label>
                  <select name="course" className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary">
                    <option>Foundation in Electrical Engineering</option>
                    <option>Electrical House & Commercial Wiring</option>
                    <option>Industrial Maintenance Technician</option>
                    <option>Solar PV Installation & Maintenance</option>
                    <option>Electric Vehicle (EV) Service Technician</option>
                    <option>PLC / SCADA Industrial Automation</option>
                    <option>Internship Program</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Message</label>
                  <textarea name="message" rows={4} className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary" placeholder="Tell us about your goals..." />
                </div>
                <button type="submit" className="btn-primary w-full !py-4">Book My Free Demo</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function ContactCard({ icon: Icon, title, lines, href }: { icon: typeof Mail; title: string; lines: string[]; href?: string }) {
  const content = (
    <div className="bg-card border border-border rounded-2xl p-6 flex gap-4 h-full">
      <div className="size-12 rounded-xl bg-primary/10 text-primary grid place-items-center shrink-0">
        <Icon size={22} />
      </div>
      <div>
        <h4 className="font-bold mb-1">{title}</h4>
        {lines.map((l) => (
          <p key={l} className="text-sm text-muted-foreground">{l}</p>
        ))}
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined} className="block transition-transform hover:scale-[1.02]">
        {content}
      </a>
    );
  }
  return content;
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="block text-sm font-semibold mb-2">{label}{required && <span className="text-accent"> *</span>}</label>
      <input name={name} type={type} required={required} className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary" />
    </div>
  );
}
