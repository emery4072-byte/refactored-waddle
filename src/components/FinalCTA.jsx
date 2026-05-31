import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="py-24 bg-primary">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <span className="font-mono text-xs tracking-[0.3em] text-primary-foreground/60 uppercase mb-6 block">
          FINAL_BUILD — Start Your Project
        </span>
        <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-primary-foreground mb-6">
          Ready to Get More
          <br />
          Construction Leads?
        </h2>
        <p className="font-body text-lg text-primary-foreground/70 max-w-xl mx-auto mb-10">
          Join 200+ construction businesses that trust SolidFrame to build their
          digital presence and generate qualified leads.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-heading font-bold uppercase tracking-wider text-sm gap-2 px-8 h-14"
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            Start Your Project <ArrowRight size={18} />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-heading font-bold uppercase tracking-wider text-sm gap-2 px-8 h-14"
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            <Phone size={18} /> Schedule a Call
          </Button>
        </div>
      </div>
    </section>
  );
}