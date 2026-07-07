import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram, Facebook } from "lucide-react";
import logoImg from "../../assets/logo.png";

export function Footer() {
  return (
    <footer className="bg-brand-surface pt-20 pb-10 border-t border-border">
      <div className="container-page grid md:grid-cols-4 gap-12 mb-12">
        <div className="md:col-span-2 max-w-sm">
          <div className="flex items-center gap-3 mb-6">
            <img src={logoImg} alt="Harikon's Ampere Academy Logo" className="size-10 object-contain" />
            <span className="font-display font-extrabold text-lg uppercase tracking-tight">
              Harikon's<span className="text-primary"> Ampere Academy</span>
            </span>
          </div>
          <p className="text-muted-foreground mb-6">
            An industry-oriented Electrical skill development institute — practical training, live labs, internships and career-focused learning for students, ITI, diploma holders and working professionals.
          </p>
          <div className="flex gap-3">
            {[Linkedin, Twitter, Instagram, Facebook].map((Icon, i) => (
              <a key={i} href="#" className="size-10 rounded-full bg-background border border-border grid place-items-center hover:border-primary hover:text-primary transition-colors" aria-label="Social link">
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-5 text-sm uppercase tracking-wider">Programs</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li><Link to="/courses" className="hover:text-primary">Electrical Foundation & Wiring</Link></li>
            <li><Link to="/courses" className="hover:text-primary">Industrial Maintenance</Link></li>
            <li><Link to="/courses" className="hover:text-primary">Solar & EV Technology</Link></li>
            <li><Link to="/courses" className="hover:text-primary">PLC / SCADA Automation</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-5 text-sm uppercase tracking-wider">Institute</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li><Link to="/about" className="hover:text-primary">About Us</Link></li>
            <li><Link to="/internships" className="hover:text-primary">Internships</Link></li>
            <li><Link to="/certifications" className="hover:text-primary">Certifications</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
          </ul>
        </div>
      </div>

      <div className="container-page pt-8 border-t border-border grid md:grid-cols-3 gap-6 mb-8">
        <a href="https://maps.app.goo.gl/h2UeNGY2bgK25JZp9" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-sm hover:text-primary transition-colors group">
          <MapPin className="size-5 text-accent shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
          <span className="text-muted-foreground">M6Q3+FX5, Gajuwaka,<br/>Visakhapatnam, Andhra Pradesh 530026</span>
        </a>
        <a href="tel:8639290066" className="flex items-start gap-3 text-sm hover:text-primary transition-colors group">
          <Phone className="size-5 text-accent shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
          <span className="text-muted-foreground">+91 86392 90066<br/>Mon–Sat, 9am–7pm</span>
        </a>
        <a href="mailto:ampereacadamy@gmail.com" className="flex items-start gap-3 text-sm hover:text-primary transition-colors group">
          <Mail className="size-5 text-accent shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
          <span className="text-muted-foreground">ampereacadamy@gmail.com</span>
        </a>
      </div>

      <div className="container-page pt-6 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} Harikon's Ampere Academy. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-primary">Privacy</a>
          <a href="#" className="hover:text-primary">Terms</a>
        </div>
      </div>
    </footer>
  );
}
