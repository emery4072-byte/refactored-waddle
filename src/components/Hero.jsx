import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";

const HERO_IMG = "https://media.base44.com/images/public/6a1b3dc416f08dd8678a6395/462b65afc_generated_451cc0c2.png";

const STATS = [
  { value: "200+", label: "Projects Delivered" },
  { value: "40%", label: "Avg. Lead Increase" },
  { value: "98%", label: "Client Retention" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-end pb-20 pt-40 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={HERO_IMG}
          alt="Steel construction site at dusk"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-3xl">
          <span className="font-mono text-xs tracking-[0.3em] text-primary uppercase mb-6 block">
            {"SITE_SPEC_01 — Web Design & Lead Generation"}
          </span>

          <div className="w-20 h-1.5 bg-primary mb-8" />

          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-7xl uppercase tracking-tight leading-[0.95] text-foreground mb-6">
            Websites That Build
            <br />
            <span className="text-primary">Your Business</span>
          </h1>

          <p className="font-body text-lg text-muted-foreground max-w-xl mb-10 leading-relaxed">
            We engineer modern, high-converting websites for contractors and
            construction businesses that want more leads, more calls, and more
            booked projects.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <Button
              size="lg"
              className="font-heading font-bold uppercase tracking-wider text-sm gap-2 px-8 h-14"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Get a Free Quote <ArrowRight size={18} />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="font-heading font-bold uppercase tracking-wider text-sm gap-2 px-8 h-14 border-foreground/20 text-foreground hover:bg-foreground/5"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              <Phone size={18} /> Book a Consultation
            </Button>
          </div>

          <div className="flex gap-12 border-t border-border pt-8">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <div className="font-heading font-extrabold text-3xl text-primary">{stat.value}</div>
                <div className="font-mono text-xs text-muted-foreground tracking-wider uppercase mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}