import SectionLabel from "./SectionLabel";
import { Factory, Zap, Smartphone, Search, Paintbrush, HeadphonesIcon, TrendingUp } from "lucide-react";

const POINTS = [
  { icon: Factory, title: "Industry-Focused Expertise", desc: "We only work with construction businesses — we know your market, your customers, and what converts." },
  { icon: TrendingUp, title: "Conversion-Focused Design", desc: "Every layout decision is driven by data and optimized to turn visitors into booked projects." },
  { icon: Zap, title: "Fast-Loading Websites", desc: "Sub-second load times that keep visitors engaged and improve your Google ranking." },
  { icon: Smartphone, title: "Mobile Responsive", desc: "Flawless performance across every device — phone, tablet, and desktop." },
  { icon: Search, title: "SEO-Ready Architecture", desc: "Built from the ground up with search engine visibility in mind." },
  { icon: Paintbrush, title: "Professional Branding", desc: "A cohesive visual identity that projects quality and builds instant trust." },
  { icon: HeadphonesIcon, title: "Ongoing Support", desc: "Dedicated account management and technical support whenever you need it." },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-card/30">
      <div className="max-w-7xl mx-auto px-6">
        <SectionLabel code="SITE_SPEC_03" title="Differentiators" />
        <h2 className="font-heading font-extrabold text-3xl sm:text-4xl uppercase tracking-tight text-foreground mb-4">
          Why <span className="text-primary">Choose</span> SolidFrame
        </h2>
        <div className="w-16 h-1 bg-primary mb-12" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {POINTS.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="p-6 bg-card border border-border rounded-lg hover:border-primary/30 transition-all duration-300 group"
              >
                <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon size={22} className="text-primary" />
                </div>
                <h3 className="font-heading font-bold text-foreground mb-2">{p.title}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}