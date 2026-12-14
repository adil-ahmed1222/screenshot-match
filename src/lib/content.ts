import { z } from "zod";
import { courses, type Course } from "@/data/courses";

export const settingsSchema = z.object({
  phone: z.string().min(7).max(30),
  whatsapp: z.string().min(7).max(30),
  email: z.string().email().nullable(),
  socials: z.array(z.object({ label: z.string().min(1).max(40), url: z.string().url() })).max(8),
});

export const testimonialSchema = z.object({
  name: z.string().min(2).max(100),
  programme: z.string().min(2).max(160),
  quote: z.string().min(10).max(1000),
});

export const faqSchema = z.object({
  question: z.string().min(4).max(240),
  answer: z.string().min(4).max(1600),
});

export const courseOverrideSchema = z.object({
  description: z.string().min(10).max(1000).optional(),
  modules: z.array(z.object({ title: z.string().min(2).max(160), description: z.string().min(4).max(1000) })).max(20).optional(),
});

export const courseOverridesSchema = z.record(z.string(), courseOverrideSchema);

export const siteContentSchema = z.object({
  settings: settingsSchema,
  testimonials: z.array(testimonialSchema).max(50),
  faqs: z.array(faqSchema).max(50),
  course_overrides: courseOverridesSchema,
});

export type SiteContent = z.infer<typeof siteContentSchema>;
export type SiteContentKey = keyof SiteContent;

export const defaultSiteContent: SiteContent = {
  settings: { phone: "+91 8688623578", whatsapp: "918688623578", email: null, socials: [] },
  testimonials: [],
  course_overrides: {},
  faqs: [
    { question: "What programmes does Nexora Institute offer?", answer: "Nexora offers seven programmes across Data Analytics, Data Science, AI/ML, AI Agents and Automation, Forward Deployment Engineering, Business Analysis and AI tool integration." },
    { question: "Which programme is suitable for beginners?", answer: "The right starting point depends on your background and goals. Data Analytics, Business Analyst and AI Integration can be accessible starting points; speak with an advisor for a personalised recommendation." },
    { question: "Do the programmes include practical projects?", answer: "Yes. The learning approach centres on practical exercises and example projects that help you apply concepts and build a portfolio of work." },
    { question: "Can non-technical students learn AI?", answer: "Yes, motivated learners from non-technical backgrounds can begin learning AI. The most suitable programme and preparation path depend on your current skills and goals." },
    { question: "What is the difference between Data Science and Data Analytics?", answer: "Data Analytics focuses on interpreting data and communicating business insights. Data Science goes further into statistics, predictive modelling and machine learning." },
    { question: "What are AI Agents and Automation?", answer: "AI agents use models, tools and workflows to pursue tasks with some autonomy. Automation connects those capabilities to repeatable business processes and integrations." },
    { question: "How can I enquire about programme fees?", answer: "Contact the Nexora enquiry team on WhatsApp or submit the enquiry form. The team will share current programme details directly." },
    { question: "How can I speak with a course advisor?", answer: "Submit the counselling form or use the WhatsApp button to contact Nexora directly on +91 8688623578." },
  ],
};

export function mergeCourses(content: SiteContent): Course[] {
  return courses.map((course) => {
    const override = content.course_overrides[course.slug];
    return {
      ...course,
      description: override?.description ?? course.description,
      modules: override?.modules ?? course.modules,
    };
  });
}
