import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 bg-primary">
        <div className="max-w-7xl mx-auto px-6 h-9 flex items-center justify-end gap-6">
          <a
            href="tel:5926454914"
            className="font-mono text-[11px] tracking-wider text-primary-foreground/80 hover:text-primary-foreground transition-colors"
          >
            (592) 645-4914
          </a>
          <a
            href="mailto:emery4072@gmail.com"
            className="font-mono text-[11px] tracking-wider text-primary-foreground/80 hover:text-primary-foreground transition-colors"
          >
            emery4072@gmail.com
          </a>
        </div>
      </div>

      <nav className="fixed top-9 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
              <span className="font-heading font-extrabold text-primary-foreground text-sm">SF</span>
            </div>
            <span className="font-heading font-bold text-foreground text-lg tracking-tight">
              SolidFrame<span className="text-primary">.</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono text-xs tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
            <Button
              size="sm"
              className="font-heading font-bold uppercase tracking-wider text-xs"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Get a Free Quote
            </Button>
          </div>

          <button className="md:hidden text-foreground" onClick={() => setOpen(!open)}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {open && (
          <div className="md:hidden bg-card border-t border-border">
            <div className="px-6 py-6 flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="font-mono text-sm tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <Button
                className="font-heading font-bold uppercase tracking-wider text-xs mt-2"
                onClick={() => {
                  setOpen(false);
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Get a Free Quote
              </Button>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}