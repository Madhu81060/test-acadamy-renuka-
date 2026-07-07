import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/site/SiteLayout";
import { CTASection } from "@/components/site/CTASection";
import heroImg from "@/assets/hero.jpg";
import electricalImg from "@/assets/course-electrical.jpg";
import aboutImg from "@/assets/about.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Inside Harikon's Ampere Academy Electrical Labs" },
      { name: "description", content: "A glimpse into Harikon's Ampere Academy's electrical labs, classrooms, training sessions and hands-on practicals." },
      { property: "og:title", content: "Gallery — Harikon's Ampere Academy" },
      { property: "og:description", content: "Inside our electrical labs, classrooms and training sessions." },
      { property: "og:url", content: "/gallery" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

const images = [
  { src: heroImg, alt: "Electrical training lab", span: "md:col-span-2 md:row-span-2" },
  { src: electricalImg, alt: "Panel wiring practical" },
  { src: aboutImg, alt: "Students collaborating on a live project" },
  { src: electricalImg, alt: "Motor rewinding lab", span: "md:col-span-2" },
  { src: aboutImg, alt: "Hands-on internship session", span: "md:col-span-2" },
];

function GalleryPage() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Gallery"
        title={<>Inside <span className="text-primary">Harikon's Ampere Academy</span>.</>}
        description="Our electrical labs, classrooms and training sessions — built to simulate real industrial worksites."
      />

      <section className="py-20">
        <div className="container-page">
          <div className="grid md:grid-cols-4 auto-rows-[200px] gap-4">
            {images.map((img, i) => (
              <div key={i} className={`relative overflow-hidden rounded-2xl group ${img.span ?? ""}`}>
                <img src={img.src} alt={img.alt} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-4 left-4 text-primary-foreground font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  {img.alt}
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
