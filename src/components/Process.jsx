import SectionLabel from "./SectionLabel";

const PROCESS_IMG = "https://media.base44.com/images/public/6a1b3dc416f08dd8678a6395/5b82633e9_generated_184f13c9.png";

const STEPS = [
  { num: "01", title: "Discovery Call", desc: "We learn about your business, your goals, and your competition to build the right strategy." },
  { num: "02", title: "Strategy & Planning", desc: "We map out the site architecture, content strategy, and conversion paths tailored to your market." },
  { num: "03", title: "Website Design", desc: "Our designers craft a custom visual experience that reflects your brand's strength and professionalism." },
  { num: "04", title: "Development", desc: "We build a fast, secure, SEO-optimized website with clean code and modern technology." },
  { num: "05", title: "Launch & Optimization", desc: "We launch your site, monitor performance, and continuously optimize for maximum lead generation." },
];

export default function Process() {
  return (
    <section id="process" className="py-24 bg-card/30 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1/3 h-full hidden lg:block">
        <img src={PROCESS_IMG} alt="Digital planning workspace" className="w-full h-full object-cover opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionLabel code="SITE_SPEC_05" title="Build Process" />
        <h2 className="font-heading font-extrabold text-3xl sm:text-4xl uppercase tracking-tight text-foreground mb-4">
          How We <span className="text-primary">Build</span>
        </h2>
        <div className="w-16 h-1 bg-primary mb-12" />

        <div className="space-y-0">
          {STEPS.map((step, i) => (
            <div
              key={step.num}
              className="flex gap-6 group"
            >
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-lg bg-card border border-border flex items-center justify-center group-hover:border-primary/50 transition-colors">
                  <span className="font-mono text-sm font-medium text-primary">{step.num}</span>
                </div>
                {i < STEPS.length - 1 && <div className="w-px flex-1 bg-border my-2" />}
              </div>
              <div className={`pb-10 ${i === STEPS.length - 1 ? "pb-0" : ""}`}>
                <h3 className="font-heading font-bold text-lg text-foreground mb-1">{step.title}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed max-w-lg">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}