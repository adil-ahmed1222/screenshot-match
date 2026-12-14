import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { HomeHero } from "@/components/nexora/hero";
import { AboutPreview, ContactSection, CoursesSection, FaqSection, Highlights, LearningJourney, ProjectsPreview, Testimonials, WhyNexora } from "@/components/nexora/home-sections";
import { RouteError, RouteNotFound } from "@/components/nexora/route-states";
import { mergeCourses } from "@/lib/content";
import { siteContentQueryOptions } from "@/lib/content-query";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(siteContentQueryOptions),
  head: () => ({
    ...pageHead("Nexora Institute | AI, Data Science & Automation Courses", "Explore industry-focused programmes in Data Science, AI/ML, Data Analytics, AI Agents, Automation and modern technology at Nexora Institute."),
    scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "EducationalOrganization", name: "Nexora Institute", description: "A next-generation technology institute preparing learners for the AI-powered future.", telephone: "+91 8688623578" }) }],
  }),
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  component: HomePage,
});

function HomePage() {
  const { data: content } = useSuspenseQuery(siteContentQueryOptions);
  return <><HomeHero /><Highlights /><CoursesSection courses={mergeCourses(content)} /><WhyNexora /><LearningJourney /><ProjectsPreview /><AboutPreview /><Testimonials testimonials={content.testimonials} /><FaqSection faqs={content.faqs} /><ContactSection /></>;
}
