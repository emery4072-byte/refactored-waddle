const CLIENTS = [
  "BuildCorp Pro", "Apex Roofing", "Summit Construction", "IronClad Builders"
];

export default function TrustedBy() {
  return (
    <section className="py-16 border-y border-border bg-card/50">
      <div className="max-w-7xl mx-auto px-6">
        <p className="font-mono text-xs tracking-[0.3em] text-muted-foreground uppercase text-center mb-10">
          {"Trusted by contractors & builders across the nation"}
        </p>
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6">
          {CLIENTS.map((name) => (
            <div
              key={name}
              className="font-heading font-bold text-lg text-muted-foreground/40 hover:text-primary/60 transition-colors duration-300 tracking-tight"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}