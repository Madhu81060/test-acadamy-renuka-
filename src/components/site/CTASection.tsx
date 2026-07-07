import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-20">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl bg-primary p-12 lg:p-20 text-primary-foreground text-center">
          <div className="absolute top-0 right-0 size-96 bg-accent/20 blur-3xl -mr-48 -mt-48" aria-hidden />
          <div className="absolute bottom-0 left-0 size-80 bg-background/10 blur-3xl -ml-40 -mb-40" aria-hidden />
          <div className="relative z-10">
            <h2 className="font-display text-3xl md:text-5xl font-extrabold mb-6">
              Ready to start your high-growth career?
            </h2>
            <p className="text-lg text-primary-foreground/85 mb-10 max-w-2xl mx-auto">
              Join our 2-day free demo classes and experience industry-grade training firsthand. No commitments — just real learning.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-accent">
                Book Free Demo <ArrowRight size={18} />
              </Link>
              <Link to="/apply" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold border-2 border-primary-foreground/25 text-primary-foreground hover:bg-primary-foreground/10 transition-colors">
                Apply Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
