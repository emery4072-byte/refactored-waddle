const LINKS = [
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary-foreground rounded-sm flex items-center justify-center">
                <span className="font-heading font-extrabold text-primary text-sm">SF</span>
              </div>
              <span className="font-heading font-bold text-primary-foreground text-lg tracking-tight">
                SolidFrame
              </span>
            </div>
            <p className="font-body text-sm text-primary-foreground/60 leading-relaxed max-w-xs">
              Web design and lead generation agency built exclusively for the construction industry.
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs tracking-widest uppercase text-primary-foreground/40 mb-4">Navigation</h4>
            <div className="space-y-2">
              {LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block font-body text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs tracking-widest uppercase text-primary-foreground/40 mb-4">Coordinates</h4>
            <div className="space-y-2 font-body text-sm text-primary-foreground/70">
              <p>42 Ocean Garden, Meten-Meer-Zorg, West Coast Demerara</p>
              <p>emery4072@gmail.com</p>
              <p>(592) 645-4914</p>
              <p>Mon-Fri 8AM-6PM CST</p>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[10px] tracking-widest text-primary-foreground/40 uppercase">
            {"\u00A9"} {new Date().getFullYear()} SolidFrame Digital. All rights reserved.
          </p>
          <p className="font-mono text-[10px] tracking-widest text-primary-foreground/40 uppercase">
            Built for the builders.
          </p>
        </div>
      </div>
    </footer>
  );
}