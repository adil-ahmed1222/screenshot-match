import { BeamsBackground } from "@/components/ui/beams-background";
import type { ReactNode } from "react";

export function PageHero({ eyebrow, title, description, children }: { eyebrow: string; title: ReactNode; description: string; children?: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden pb-16 pt-40 sm:pb-24">
      <BeamsBackground intensity="low" className="-z-10" />
      <div className="absolute left-1/2 top-0 -z-10 size-[500px] -translate-x-1/2 rounded-full bg-primary/10 blur-[130px]" />
      <div className="section-shell">
        <p className="text-xs font-semibold tracking-[0.24em] text-cyan">{eyebrow}</p>
        <h1 className="mt-5 max-w-5xl text-[clamp(2.8rem,6vw,5.5rem)] font-bold leading-[1.02] tracking-[-0.05em]">{title}</h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">{description}</p>
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, description, align = "left" }: { eyebrow: string; title: ReactNode; description?: string; align?: "left" | "center" }) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="text-xs font-semibold tracking-[0.24em] text-cyan">{eyebrow}</p>
      <h2 className="mt-4 text-[clamp(2rem,4vw,3.7rem)] font-semibold leading-[1.08] tracking-[-0.04em]">{title}</h2>
      {description && <p className="mt-5 text-base leading-7 text-muted-foreground">{description}</p>}
    </div>
  );
}
