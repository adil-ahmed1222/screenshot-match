import { Link } from "@tanstack/react-router";

export function NexoraMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path d="M24 3 43 14v20L24 45 5 34V14Z" fill="none" stroke="currentColor" strokeWidth="1.5" opacity=".45" />
      <path d="m24 8 14 8v16l-14 8-14-8V16Z" fill="currentColor" opacity=".08" />
      <path d="M16 31V17l16 14V17" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="square" strokeLinejoin="miter" />
      <circle cx="24" cy="8" r="2" fill="currentColor" />
      <circle cx="38" cy="32" r="2" fill="currentColor" />
    </svg>
  );
}

export function NexoraLogo({ linked = true }: { linked?: boolean }) {
  const content = (
    <span className="inline-flex items-center gap-3 text-foreground">
      <NexoraMark className="size-9 shrink-0 text-cyan" />
      <span className="min-w-0">
        <span className="block font-display text-lg font-bold tracking-[0.18em]">NEXORA</span>
        <span className="block text-[0.55rem] font-medium tracking-[0.42em] text-muted-foreground">INSTITUTE</span>
      </span>
    </span>
  );
  return linked ? <Link to="/" aria-label="Nexora Institute home">{content}</Link> : content;
}
