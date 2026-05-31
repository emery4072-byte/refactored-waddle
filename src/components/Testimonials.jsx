import SectionLabel from "./SectionLabel";
import { Star } from "lucide-react";

const REVIEWS = [
  {
    name: "Mike Henderson",
    company: "BuildCorp Pro",
    role: "Owner",
    text: "SolidFrame completely transformed our online presence. We went from zero web leads to 15+ qualified leads per week within 3 months of launching our new site.",
    rating: 5,
  },
  {
    name: "Sarah Chen",
    company: "PrimeLine Electric",
    role: "Marketing Director",
    text: "Their understanding of the construction industry is unmatched. The website they built for us actually speaks our customers' language and converts like nothing we've had before.",
    rating: 5,
  },
  {
    name: "James Kofoed",
    company: "Apex Roofing",
    role: "Founder",
    text: "Fast, professional, and results-driven. Our Google ranking jumped from page 4 to the top 3 within 8 weeks. The ROI on this investment has been incredible.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionLabel code="SITE_SPEC_06" title="Client Reports" />
        <h2 className="font-heading font-extrabold text-3xl sm:text-4xl uppercase tracking-tight text-foreground mb-4">
          What Our <span className="text-primary">Clients</span> Say
        </h2>
        <div className="w-16 h-1 bg-primary mb-12" />

        <div className="grid md:grid-cols-3 gap-6">
          {REVIEWS.map((r) => (
            <div
              key={r.name}
              className="p-6 bg-card border border-border rounded-lg hover:border-primary/20 transition-all duration-300"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} size={14} className="fill-primary text-primary" />
                ))}
              </div>
              <p className="font-body text-sm text-muted-foreground leading-relaxed mb-6 italic">
                "{r.text}"
              </p>
              <div className="border-t border-border pt-4">
                <div className="font-heading font-bold text-foreground text-sm">{r.name}</div>
                <div className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
                  {r.role} — {r.company}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}