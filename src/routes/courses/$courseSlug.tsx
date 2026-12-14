import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, Check, CheckCircle2, MessageCircle } from "lucide-react";
import { CourseVisual } from "@/components/nexora/course-card";
import { EnquiryForm } from "@/components/nexora/enquiry-form";
import { PageHero, SectionHeading } from "@/components/nexora/page-hero";
import { RouteError, RouteNotFound } from "@/components/nexora/route-states";
import { courses, getCourse } from "@/data/courses";
import { mergeCourses } from "@/lib/content";
import { siteContentQueryOptions } from "@/lib/content-query";
import { whatsappUrl } from "@/lib/nexora";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/courses/$courseSlug")({
  loader: ({ params, context }) => {
    if (!getCourse(params.courseSlug)) throw notFound();
    return context.queryClient.ensureQueryData(siteContentQueryOptions);
  },
  head: ({ params }) => {
    const course = getCourse(params.courseSlug);
    return pageHead(course ? `${course.title} | Nexora Institute` : "Programme | Nexora Institute", course?.description ?? "Explore practical technology education at Nexora Institute.");
  },
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  component: CourseDetailPage,
});

function CourseDetailPage() {
  const { courseSlug } = Route.useParams();
  const { data: content } = useSuspenseQuery(siteContentQueryOptions);
  const course = mergeCourses(content).find((item) => item.slug === courseSlug);
  if (!course) return <RouteNotFound />;
  const others = courses.filter((item) => item.slug !== course.slug).slice(0, 3);
  return <><PageHero eyebrow={`PROGRAMME ${course.number} · NEXORA INSTITUTE`} title={<>{course.shortTitle} <span className="text-gradient">with purpose.</span></>} description={course.description}><div className="flex flex-col gap-3 sm:flex-row"><a href={whatsappUrl(course.title)} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"><MessageCircle className="size-4" /> Enquire on WhatsApp</a><a href="#course-enquiry" className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold hover:bg-accent">Request counselling <ArrowRight className="size-4" /></a></div></PageHero><section className="pb-24"><div className="section-shell grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr]"><div className="lg:sticky lg:top-28"><CourseVisual course={course} /><div className="mt-5 flex flex-wrap gap-2">{course.topics.map((topic) => <span key={topic} className="rounded-full border border-border bg-secondary/50 px-3 py-1.5 text-xs text-secondary-foreground">{topic}</span>)}</div></div><div><SectionHeading eyebrow="COURSE OVERVIEW" title="From concepts to practical capability." /><p className="mt-6 text-base leading-8 text-muted-foreground">{course.overview}</p><h2 className="mt-12 text-2xl font-semibold">What you’ll explore</h2><div className="mt-6 space-y-4">{course.modules.map((module, index) => <div key={module.title} className="glass-panel grid grid-cols-[auto_1fr] gap-5 rounded-2xl p-5"><span className="font-display text-xs text-cyan">0{index + 1}</span><div><h3 className="font-semibold">{module.title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{module.description}</p></div></div>)}</div></div></div></section><section className="bg-secondary/20 py-24"><div className="section-shell grid gap-12 lg:grid-cols-2"><div><SectionHeading eyebrow="LEARNING OUTCOMES" title="Skills you can take into your next project." /><div className="mt-8 space-y-4">{course.outcomes.map((outcome) => <div key={outcome} className="flex items-start gap-3 text-sm leading-6 text-secondary-foreground"><CheckCircle2 className="mt-0.5 size-5 shrink-0 text-cyan" />{outcome}</div>)}</div><p className="mt-8 rounded-2xl border border-border p-5 text-sm leading-6 text-muted-foreground">Current schedules, fees, certification details and eligibility guidance are not published as assumptions. Ask the Nexora team for the latest information about this programme.</p></div><div id="course-enquiry" className="scroll-mt-28"><h2 className="mb-5 text-2xl font-semibold">Ask about {course.shortTitle}</h2><EnquiryForm defaultCourse={course.title} compact /></div></div></section><section className="py-24"><div className="section-shell"><SectionHeading eyebrow="KEEP EXPLORING" title="Other future-focused paths." /><div className="mt-8 grid gap-4 md:grid-cols-3">{others.map((item) => <Link key={item.slug} to="/courses/$courseSlug" params={{ courseSlug: item.slug }} className="glass-panel group rounded-2xl p-6 hover:bg-accent"><p className="text-xs text-cyan">PROGRAMME {item.number}</p><h3 className="mt-3 text-lg font-semibold">{item.shortTitle}</h3><span className="mt-5 flex items-center gap-2 text-xs text-muted-foreground group-hover:text-cyan"><Check className="size-3.5" /> View programme <ArrowRight className="size-3.5" /></span></Link>)}</div></div></section></>;
}
