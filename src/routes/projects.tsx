import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/nexora/page-hero";
import { ProjectCard } from "@/components/nexora/project-card";
import { learningProjects } from "@/data/projects";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/projects")({
  head: () => pageHead("Example Learning Projects | Nexora Institute", "Explore example AI, analytics, data science and automation projects that represent Nexora’s practical learning approach."),
  component: ProjectsPage,
});

function ProjectsPage() {
  return <><PageHero eyebrow="EXAMPLE LEARNING PROJECTS" title={<>Build. Experiment. <span className="text-gradient">Create.</span></>} description="These are illustrative learning projects, not claimed student work. They show the kinds of practical systems, workflows and analyses that can turn technology concepts into portfolio-ready experience."><Link to="/courses" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground">Find your programme <ArrowRight className="size-4" /></Link></PageHero><section className="pb-28"><div className="section-shell"><div className="mb-8 rounded-2xl border border-primary/25 bg-primary/5 p-5 text-sm leading-6 text-muted-foreground"><strong className="font-medium text-foreground">A note on authenticity:</strong> every item below is clearly presented as an example learning project. Genuine student projects can replace these examples when supplied and approved.</div><div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{learningProjects.map((project) => <ProjectCard key={project.title} project={project} />)}</div></div></section></>;
}
