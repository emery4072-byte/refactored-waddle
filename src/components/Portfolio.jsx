import SectionLabel from "./SectionLabel";
import { ArrowUpRight } from "lucide-react";

const PROJECTS = [
  {
    image: "https://media.base44.com/images/public/6a1b3dc416f08dd8678a6395/462e80d65_generated_34d61d9d.png",
    title: "Apex Luxury Homes",
    category: "Residential Builder",
    metric: "+240%",
    metricLabel: "Lead Increase",
    desc: "Complete brand overhaul and high-conversion website redesign for a premium residential builder.",
  },
  {
    image: "https://media.base44.com/images/public/6a1b3dc416f08dd8678a6395/2c67b72bb_generated_d61c239d.png",
    title: "CoreStone Commercial",
    category: "Commercial Construction",
    metric: "+180%",
    metricLabel: "Web Traffic",
    desc: "SEO-driven website and lead generation system for a mid-size commercial construction firm.",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionLabel code="SITE_SPEC_04" title="Built Portfolio" />
        <h2 className="font-heading font-extrabold text-3xl sm:text-4xl uppercase tracking-tight text-foreground mb-4">
          Projects <span className="text-primary">Delivered</span>
        </h2>
        <div className="w-16 h-1 bg-primary mb-12" />

        <div className="grid lg:grid-cols-3 gap-6">
          {PROJECTS.map((p) => (
            <div
              key={p.title}
              className="group relative bg-card border border-border rounded-lg overflow-hidden hover:border-primary/30 transition-all duration-300"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <span className="font-mono text-[10px] tracking-widest text-primary uppercase bg-background/80 backdrop-blur px-2 py-1 rounded">
                    {p.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-heading font-bold text-xl text-foreground">{p.title}</h3>
                  <ArrowUpRight size={18} className="text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">{p.desc}</p>
                <div className="border-t border-border pt-4">
                  <div className="font-heading font-extrabold text-3xl text-primary">{p.metric}</div>
                  <div className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
                    {p.metricLabel}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}