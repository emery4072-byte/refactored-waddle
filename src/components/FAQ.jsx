import SectionLabel from "./SectionLabel";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const QUESTIONS = [
  { q: "How long does a website take to build?", a: "Most projects are completed within 4-8 weeks depending on complexity. A simple Starter package can be live in 3-4 weeks, while Premium builds typically take 6-8 weeks including strategy, design, development, and testing phases." },
  { q: "Do you work with small contractors?", a: "Absolutely. We work with construction businesses of all sizes — from solo contractors looking to establish their first online presence to large firms wanting to scale their lead generation. Our Starter package is designed specifically for smaller operations." },
  { q: "Do you provide SEO services?", a: "Yes. Every website we build includes foundational SEO. Our Growth and Premium packages include advanced SEO strategies with keyword research, local SEO optimization, content strategy, and ongoing ranking monitoring." },
  { q: "Can you redesign an existing website?", a: "Yes. Many of our clients come to us with outdated or underperforming websites. We audit your current site, identify conversion bottlenecks, and build a modern replacement that actually generates leads." },
  { q: "Do you offer ongoing maintenance?", a: "Yes. All packages include 30 days of post-launch support. Our Premium package includes ongoing monthly management. We also offer standalone maintenance plans for any website we build." },
];

export default function FAQ() {
  return (
    <section className="py-24">
      <div className="max-w-3xl mx-auto px-6">
        <SectionLabel code="SITE_SPEC_08" title="Knowledge Base" />
        <h2 className="font-heading font-extrabold text-3xl sm:text-4xl uppercase tracking-tight text-foreground mb-4">
          Frequently <span className="text-primary">Asked</span>
        </h2>
        <div className="w-16 h-1 bg-primary mb-12" />

        <Accordion type="single" collapsible className="space-y-3">
          {QUESTIONS.map((item, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="bg-card border border-border rounded-lg px-6 data-[state=open]:border-primary/30 transition-colors"
            >
              <AccordionTrigger className="font-heading font-bold text-foreground text-sm hover:no-underline py-5">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="font-body text-sm text-muted-foreground leading-relaxed pb-5">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}