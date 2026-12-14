import { Link } from "@tanstack/react-router";
import { ArrowUpRight, BarChart3, Blocks, Bot, BrainCircuit, BriefcaseBusiness, CloudCog, MessageCircle, Network, type LucideIcon } from "lucide-react";
import type { Course } from "@/data/courses";
import { whatsappUrl } from "@/lib/nexora";

const iconMap: Record<Course["visual"], LucideIcon> = {
  analytics: BarChart3,
  science: Network,
  intelligence: BrainCircuit,
  agents: Bot,
  deployment: CloudCog,
  business: BriefcaseBusiness,
  tools: Blocks,
};

export function CourseVisual({ course }: { course: Course }) {
  const Icon = iconMap[course.visual];
  return (
    <div className="relative h-44 overflow-hidden rounded-2xl border border-border/70 bg-background/70" aria-hidden="true">
      <div className="grid-surface absolute inset-0 opacity-45" />
      <div className="absolute left-1/2 top-1/2 size-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-2xl" />
      <div className="absolute left-1/2 top-1/2 size-28 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/40 animate-orbit">
        <span className="absolute -top-1 left-1/2 size-2 rounded-full bg-cyan shadow-[0_0_14px_var(--cyan)]" />
        <span className="absolute bottom-3 left-0 size-1.5 rounded-full bg-neon" />
      </div>
      <div className="absolute left-1/2 top-1/2 flex size-20 -translate-x-1/2 -translate-y-1/2 rotate-45 items-center justify-center rounded-2xl border border-primary/50 bg-card/80 shadow-2xl backdrop-blur-md">
        <Icon className="size-8 -rotate-45 text-cyan" strokeWidth={1.35} />
      </div>
      <div className="absolute bottom-4 left-4 flex h-8 items-end gap-1 opacity-60">
        {[10, 22, 15, 28, 19].map((height, index) => <span key={index} className="w-1 rounded-full bg-linear-to-t from-electric to-cyan" style={{ height }} />)}
      </div>
      <span className="absolute right-4 top-4 font-display text-[0.6rem] tracking-[0.25em] text-muted-foreground">NEX / {course.number}</span>
    </div>
  );
}

export function CourseCard({ course }: { course: Course }) {
  return (
    <article className="course-tilt glass-panel flex h-full flex-col rounded-3xl p-4">
      <CourseVisual course={course} />
      <div className="flex flex-1 flex-col px-2 pb-2 pt-6">
        <p className="text-[0.65rem] font-semibold tracking-[0.22em] text-cyan">PROGRAMME {course.number}</p>
        <h3 className="mt-3 text-xl font-semibold leading-tight tracking-tight">{course.title}</h3>
        <p className="mt-4 flex-1 text-sm leading-6 text-muted-foreground">{course.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {course.topics.slice(0, 3).map((topic) => <span key={topic} className="rounded-full border border-border bg-secondary/50 px-2.5 py-1 text-[0.65rem] text-secondary-foreground">{topic}</span>)}
          <span className="rounded-full px-2.5 py-1 text-[0.65rem] text-muted-foreground">+{course.topics.length - 3} topics</span>
        </div>
        <div className="mt-7 grid grid-cols-[1fr_auto] gap-2">
          <Link to="/courses/$courseSlug" params={{ courseSlug: course.slug }} className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-primary px-4 text-xs font-semibold text-primary-foreground hover:bg-primary/90">Learn More <ArrowUpRight className="size-3.5" /></Link>
          <a href={whatsappUrl(course.title)} target="_blank" rel="noreferrer" aria-label={`Enquire about ${course.title} on WhatsApp`} className="inline-flex size-10 items-center justify-center rounded-full border border-border text-whatsapp hover:bg-accent"><MessageCircle className="size-4" /></a>
        </div>
      </div>
    </article>
  );
}
