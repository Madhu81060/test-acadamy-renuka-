import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/site/SiteLayout";
import { CTASection } from "@/components/site/CTASection";
import { Target, Eye, Heart, Award } from "lucide-react";
import aboutImg from "@/assets/about.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Harikon's Ampere Academy — Our Mission and Story" },
      { name: "description", content: "Learn about Harikon's Ampere Academy — a leading training institute committed to bridging the gap between academic learning and industry excellence." },
      { property: "og:title", content: "About Harikon's Ampere Academy" },
      { property: "og:description", content: "Bridging the gap between academic learning and industry excellence." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const values = [
  { icon: Target, title: "Our Mission", desc: "Empower students, ITI trainees, diploma holders and professionals with practical electrical skills that lead to real careers." },
  { icon: Eye, title: "Our Vision", desc: "To be the most trusted bridge between electrical education and industrial excellence — from house wiring to automation." },
  { icon: Heart, title: "Our Values", desc: "Integrity in training, transparency in placement, and an unwavering commitment to every learner's growth." },
  { icon: Award, title: "Our Promise", desc: "Hands-on practical training on real equipment, recognised certifications, and dedicated placement assistance." },
];

function AboutPage() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="About Us"
        title={<>Building careers through <span className="text-primary">industry-grade</span> electrical training.</>}
        description="Harikon's Ampere Academy is an industry-oriented electrical skill development institute — practical training, live labs, internships and career-focused learning."
      />

      <section className="py-20">
        <div className="container-page grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-elevated">
              <img src={aboutImg} alt="Harikon's Ampere Academy electrical training lab" width={1200} height={800} loading="lazy" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-accent text-accent-foreground rounded-2xl px-6 py-5 shadow-warm hidden sm:block">
              <div className="font-display text-2xl font-extrabold">Learning</div>
              <div className="text-xs uppercase tracking-wider font-semibold">by Doing</div>
            </div>
          </div>
          <div>
            <span className="eyebrow mb-5">Our Story</span>
            <h2 className="font-display text-4xl font-extrabold mb-6">An institute built by industry — for industry.</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Harikon's Ampere Academy was founded with a clear conviction: traditional education leaves a wide gap between what is taught and what the electrical industry actually needs. We close that gap.
            </p>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Our trainers are working professionals with industry experience. Our labs simulate real electrical worksites — wiring, panels, motors, solar and automation. Our curriculum is designed for 10th, Intermediate, ITI, Diploma and Engineering students alike.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              From basics to brilliance — we don't just teach skills, we build careers.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-brand-surface">
        <div className="container-page">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="eyebrow mb-5">What drives us</span>
            <h2 className="font-display text-4xl font-extrabold">Mission, vision, values</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-background border border-border rounded-2xl p-7 hover:border-primary hover:shadow-elevated transition-all">
                <div className="size-12 rounded-xl bg-accent/15 text-accent grid place-items-center mb-5">
                  <v.icon size={22} />
                </div>
                <h3 className="font-display text-lg font-bold mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </SiteLayout>
  );
}
