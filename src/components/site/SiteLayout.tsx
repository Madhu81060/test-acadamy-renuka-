import type { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
}) {
  return (
    <section className="bg-gradient-to-b from-brand-surface to-background border-b border-border">
      <div className="container-page py-20 lg:py-28 text-center">
        <span className="eyebrow mb-5 animate-fade-up">{eyebrow}</span>
        <h1 className="font-display text-4xl md:text-6xl font-extrabold leading-[1.05] max-w-4xl mx-auto animate-fade-up">
          {title}
        </h1>
        <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-up">
          {description}
        </p>
      </div>
    </section>
  );
}
