import SectionLabel from "./SectionLabel";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight } from "lucide-react";

const PACKAGES = [
  {
    name: "Starter",
    code: "PKG_01",
    price: "$150",
    desc: "Simple business website to establish your online presence.",
    features: [
      "3-page responsive website",
      "Mobile-optimized design",
      "Contact form integration",
      "Basic SEO setup",
      "Google Analytics",
      "SSL security certificate",
    ],
  },
  {
    name: "Growth",
    code: "PKG_02",
    price: "$250",
    desc: "SEO-driven site with lead capture and multiple service pages.",
    popular: true,
    features: [
      "5-page custom website",
      "Advanced SEO optimization",
      "Lead capture system",
      "Multiple service pages",
      "Blog integration",
      "Google Business setup",
      "Social media integration",
      "Monthly performance report",
    ],
  },
  {
    name: "Premium",
    code: "PKG_03",
    price: "$450",
    desc: "Full-scale digital engine with booking, SEO, and ongoing management.",
    features: [
      "10-page custom website",
      "Advanced SEO strategy",
      "Online booking system",
      "Custom integrations",
      "Monthly management",
      "Priority support",
      "Conversion optimization",
      "Dedicated account manager",
      "Quarterly strategy reviews",
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-card/30">
      <div className="max-w-7xl mx-auto px-6">
        <SectionLabel code="SITE_SPEC_07" title="Project Estimates" />
        <h2 className="font-heading font-extrabold text-3xl sm:text-4xl uppercase tracking-tight text-foreground mb-4">
          Investment <span className="text-primary">Tiers</span>
        </h2>
        <div className="w-16 h-1 bg-primary mb-12" />

        <div className="grid lg:grid-cols-3 gap-6">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.code}
              className={`relative p-6 rounded-lg border transition-all duration-300 ${
                pkg.popular
                  ? "bg-card border-primary/50 ring-1 ring-primary/20"
                  : "bg-card border-border hover:border-primary/20"
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-6">
                  <span className="font-mono text-[10px] tracking-widest uppercase bg-primary text-primary-foreground px-3 py-1 rounded-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}

              <span className="font-mono text-[10px] tracking-widest text-muted-foreground">{pkg.code}</span>
              <h3 className="font-heading font-extrabold text-2xl text-foreground mt-1">{pkg.name}</h3>
              <p className="font-body text-sm text-muted-foreground mb-4">{pkg.desc}</p>

              <div className="mb-6">
                <span className="font-heading font-extrabold text-4xl text-primary">{pkg.price}</span>
                <span className="font-mono text-xs text-muted-foreground ml-2">/ project</span>
              </div>

              <div className="space-y-3 mb-8">
                {pkg.features.map((f) => (
                  <div key={f} className="flex items-start gap-3">
                    <Check size={14} className="text-primary mt-0.5 shrink-0" />
                    <span className="font-body text-sm text-muted-foreground">{f}</span>
                  </div>
                ))}
              </div>

              <Button
                className={`w-full font-heading font-bold uppercase tracking-wider text-xs gap-2 ${
                  pkg.popular ? "" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                Request Estimate <ArrowRight size={14} />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}