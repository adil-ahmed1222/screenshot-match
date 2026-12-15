import { ArrowUpRight, BarChart3, Bot, FileScan, Network, ScanSearch, Workflow } from "lucide-react";
import type { LearningProject } from "@/data/projects";

const patternIcons = { resume: FileScan, dashboard: BarChart3, support: Bot, leads: ScanSearch, predictive: Network, agents: Workflow };

export function ProjectMockup({ project }: { project: LearningProject }) {
  const Icon = patternIcons[project.pattern];
  return (
    <div className="project-preview relative h-52 overflow-hidden rounded-2xl border border-border/70 bg-background p-4" aria-hidden="true">
      <div className="flex items-center gap-1.5 border-b border-border/70 pb-3"><span className="size-1.5 rounded-full bg-neon" /><span className="size-1.5 rounded-full bg-electric" /><span className="size-1.5 rounded-full bg-cyan" /><span className="ml-3 h-1.5 w-20 rounded-full bg-muted" /></div>
      <div className="mt-4 grid grid-cols-[42px_1fr] gap-4">
        <div className="space-y-2">{[1, 2, 3, 4].map((item) => <div key={item} className="h-6 rounded-md border border-border/60 bg-secondary/50" />)}</div>
        <div className="relative rounded-xl border border-primary/25 bg-primary/5 p-4">
          <div className="flex items-start justify-between"><div><div className="h-2 w-24 rounded-full bg-muted" /><div className="mt-2 h-3 w-32 rounded-full bg-secondary" /></div><Icon className="size-7 text-cyan" strokeWidth={1.4} /></div>
          <div className="mt-6 flex h-16 items-end gap-2">
            {[35, 58, 44, 76, 62, 88, 70].map((height, index) => <div key={index} className="flex-1 rounded-t-sm bg-linear-to-t from-electric/30 to-cyan/70" style={{ height: `${height}%` }} />)}
          </div>
          <div className="absolute bottom-4 right-4 size-12 rounded-full border border-neon/40 border-t-neon rotate-45" />
        </div>
      </div>
    </div>
  );
}

export function ProjectCard({ project }: { project: LearningProject }) {
  return (
    <article className="glass-panel group rounded-3xl p-4 transition-transform duration-300 hover:-translate-y-1.5">
      <ProjectMockup project={project} />
      <div className="p-2 pt-5">
        <div className="flex items-center justify-between gap-4"><p className="text-[0.65rem] font-semibold tracking-[0.18em] text-cyan">{project.category.toUpperCase()}</p><span className="rounded-full border border-border px-2 py-1 text-[0.58rem] text-muted-foreground">EXAMPLE LEARNING PROJECT</span></div>
        <h3 className="mt-4 text-xl font-semibold leading-snug">{project.title}</h3>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">{project.description}</p>
        <div className="mt-5 flex items-center justify-between gap-4"><div className="flex flex-wrap gap-2">{project.tools.map((tool) => <span key={tool} className="text-xs text-secondary-foreground">{tool}</span>)}</div><ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan" /></div>
      </div>
    </article>
  );
}
