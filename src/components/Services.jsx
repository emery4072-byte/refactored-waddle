import { useState } from "react";
import SectionLabel from "./SectionLabel";
import {
  Monitor, Palette, Search, Target, MapPin, Smartphone, Wrench, ShieldCheck, ChevronRight
} from "lucide-react";

const SERVICES_IMG = "https://media.base44.com/images/public/6a1b3dc416f08dd8678a6395/f85535839_generated_1ed7d8b8.png";

const SERVICES = [
  { icon: Monitor, title: "Custom Website Design", code: "WEB_01", desc: "Bespoke websites engineered for your construction brand — designed to convert visitors into leads with clarity and authority." },
  { icon: Palette, title: "Construction Branding", code: "BRD_02", desc: "Professional visual identity systems that project the strength and reliability of your business across every touchpoint." },
  { icon: Search, title: "SEO for Contractors", code: "SEO_03", desc: "Dominate local search results so homeowners and developers find you first when they need construction services." },
  { icon: Target, title: "Lead Generation", code: "LDG_04", desc: "Strategic funnels and landing pages that turn online traffic into qualified leads and booked consultations." },
  { icon: MapPin, title: "Google Business Optimization", code: "GBP_05", desc: "Maximize your Google Maps visibility with an optimized profile that drives calls, directions, and trust." },
  { icon: Smartphone, title: "Mobile Optimization", code: "MOB_06", desc: "Fast, responsive sites that look and perform flawlessly on every device — because 70% of your leads browse on mobile." },
  { icon: Wrench, title: "Website Maintenance", code: "MNT_07", desc: "Ongoing technical support, updates, and performance monitoring so your site never lets you down." },
  { icon: ShieldCheck, title: "Fast Hosting & Security", code: "HST_08", desc: "Enterprise-grade hosting with SSL, daily backups, and sub-second load times for maximum performance." },
];

export default function Services() {
  const [expanded, setExpanded] = useState(null);

  return (
    <section id="services" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block">
        <img src={SERVICES_IMG} alt="Architectural tools" className="w-full h-full object-cover opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-background to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionLabel code="SITE_SPEC_02" title="Service Modules" />

        <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-foreground mb-4">
          Full-Stack Digital
          <br />
          <span className="text-primary">Construction</span> Services
        </h2>
        <div className="w-16 h-1 bg-primary mb-12" />

        <div className="grid md:grid-cols-2 gap-4">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            const isOpen = expanded === i;
            return (
              <button
                key={s.code}
                onClick={() => setExpanded(isOpen ? null : i)}
                className={`text-left p-6 rounded-lg border transition-all duration-300 group ${
                  isOpen ? "bg-card border-primary/30" : "bg-card/50 border-border hover:border-primary/20"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-lg transition-colors ${isOpen ? "bg-primary/20" : "bg-secondary"}`}>
                    <Icon size={20} className={isOpen ? "text-primary" : "text-muted-foreground"} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-mono text-[10px] tracking-widest text-muted-foreground">{s.code}</span>
                        <h3 className="font-heading font-bold text-foreground text-lg">{s.title}</h3>
                      </div>
                      <ChevronRight
                        size={16}
                        className={`text-muted-foreground transition-transform duration-300 ${isOpen ? "rotate-90 text-primary" : ""}`}
                      />
                    </div>
                    {isOpen && (
                      <p className="font-body text-muted-foreground text-sm mt-3 leading-relaxed">
                        {s.desc}
                      </p>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}