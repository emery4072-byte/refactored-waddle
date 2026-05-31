export default function SectionLabel({ code, title }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className="font-mono text-xs tracking-widest text-primary uppercase">
        {code}
      </span>
      <div className="h-px flex-1 bg-border max-w-[60px]" />
      <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
        {title}
      </span>
    </div>
  );
}