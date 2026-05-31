import { useForm, ValidationError } from "@formspree/react";
import SectionLabel from "./SectionLabel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowRight, Mail, Phone, Clock, MapPin } from "lucide-react";

const SERVICES_LIST = [
  "Custom Website Design",
  "Construction Branding",
  "SEO for Contractors",
  "Lead Generation",
  "Google Business Optimization",
  "Website Redesign",
  "Full Package",
];

export default function Contact() {
  const [state, handleSubmit] = useForm("xqejovpj");

  return (
    <section id="contact" className="py-24 bg-card/30">
      <div className="max-w-7xl mx-auto px-6">
        <SectionLabel code="SITE_SPEC_09" title="Direct Line" />
        <h2 className="font-heading font-extrabold text-3xl sm:text-4xl uppercase tracking-tight text-foreground mb-4">
          Start Your <span className="text-primary">Project</span>
        </h2>
        <div className="w-16 h-1 bg-primary mb-12" />

        <div className="grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-3">
            {state.succeeded ? (
              <div className="bg-card border border-primary/30 rounded-lg p-12 text-center">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <ArrowRight size={24} className="text-primary" />
                </div>
                <h3 className="font-heading font-bold text-2xl text-foreground mb-2">Blueprint Request Received</h3>
                <p className="font-body text-muted-foreground">{"We'll review your project details and get back to you within 24 hours."}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase mb-2 block">Full Name *</label>
                    <Input name="name" placeholder="John Anderson" required className="bg-card border-border h-12 font-body" />
                    <ValidationError field="name" prefix="Name" errors={state.errors} className="text-destructive text-xs mt-1" />
                  </div>
                  <div>
                    <label className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase mb-2 block">Email *</label>
                    <Input type="email" name="email" placeholder="john@company.com" required className="bg-card border-border h-12 font-body" />
                    <ValidationError field="email" prefix="Email" errors={state.errors} className="text-destructive text-xs mt-1" />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase mb-2 block">Phone</label>
                    <Input name="phone" placeholder="(555) 123-4567" className="bg-card border-border h-12 font-body" />
                  </div>
                  <div>
                    <label className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase mb-2 block">Company</label>
                    <Input name="company" placeholder="Your Construction Company" className="bg-card border-border h-12 font-body" />
                  </div>
                </div>
                <div>
                  <label className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase mb-2 block">Service Interest</label>
                  <Select name="service_interest">
                    <SelectTrigger className="bg-card border-border h-12 font-body">
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      {SERVICES_LIST.map((s) => (
                        <SelectItem key={s} value={s}>{s}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase mb-2 block">Project Details *</label>
                  <Textarea name="message" placeholder="Tell us about your project, goals, and timeline..." required rows={5} className="bg-card border-border font-body" />
                  <ValidationError field="message" prefix="Message" errors={state.errors} className="text-destructive text-xs mt-1" />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  disabled={state.submitting}
                  className="font-heading font-bold uppercase tracking-wider text-sm gap-2 px-8 h-14 w-full sm:w-auto"
                >
                  {state.submitting ? "Submitting..." : "Request Your Blueprint"} <ArrowRight size={16} />
                </Button>
              </form>
            )}
          </div>

          <div className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="font-heading font-bold text-foreground mb-4">Contact Information</h3>
              <div className="space-y-4">
                {[
                  { icon: Mail, label: "Email", value: "emery4072@gmail.com" },
                  { icon: Phone, label: "Phone", value: "(592) 645-4914" },
                  { icon: MapPin, label: "Location", value: "42 Ocean Garden, Meten-Meer-Zorg, West Coast Demerara" },
                  { icon: Clock, label: "Hours", value: "Mon-Fri 8AM-6PM CST" },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex items-start gap-3">
                      <div className="p-2 bg-card border border-border rounded-lg">
                        <Icon size={16} className="text-primary" />
                      </div>
                      <div>
                        <div className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">{item.label}</div>
                        <div className="font-body text-sm text-foreground">{item.value}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="p-6 bg-card border border-border rounded-lg">
              <h4 className="font-heading font-bold text-foreground text-sm mb-2">Quick Response Guarantee</h4>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                Every inquiry receives a personal response within 24 hours. No automated replies, no runaround — just a real conversation about your project.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}