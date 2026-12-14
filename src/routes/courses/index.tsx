import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { MessageCircle } from "lucide-react";
import { CourseCard } from "@/components/nexora/course-card";
import { PageHero } from "@/components/nexora/page-hero";
import { RouteError, RouteNotFound } from "@/components/nexora/route-states";
import { mergeCourses } from "@/lib/content";
import { siteContentQueryOptions } from "@/lib/content-query";
import { whatsappUrl } from "@/lib/nexora";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/courses/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(siteContentQueryOptions),
  head: () => pageHead("AI & Technology Programmes | Nexora Institute", "Explore seven practical Nexora programmes in Data Analytics, Data Science, AI/ML, AI Agents, deployment engineering, business analysis and AI tools."),
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  component: CoursesPage,
});

function CoursesPage() {
  const { data: content } = useSuspenseQuery(siteContentQueryOptions);
  const courseList = mergeCourses(content);
  return <><PageHero eyebrow="EXPLORE THE FUTURE OF TECHNOLOGY" title={<>Choose your path. <span className="text-gradient">Build what comes next.</span></>} description="Seven industry-focused programmes designed around practical concepts, modern tools and hands-on learning. Course fees, schedules and other current details are available from the enquiry team."><a href={whatsappUrl()} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold hover:bg-accent"><MessageCircle className="size-4 text-whatsapp" /> Ask which course fits you</a></PageHero><section className="pb-28"><div className="section-shell grid gap-6 md:grid-cols-2 xl:grid-cols-3">{courseList.map((course) => <CourseCard key={course.slug} course={course} />)}</div></section></>;
}
