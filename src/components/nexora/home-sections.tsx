import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, BrainCircuit, BriefcaseBusiness, ChevronDown, Compass, FolderKanban, Lightbulb, MessageCircle, Quote, Rocket, ShieldCheck, Wrench } from "lucide-react";
import type { Course } from "@/data/courses";
import { learningProjects } from "@/data/projects";
import type { SiteContent } from "@/lib/content";
import { whatsappUrl } from "@/lib/nexora";
import { CourseCard } from "./course-card";
import { EnquiryForm } from "./enquiry-form";
import { SectionHeading } from "./page-hero";
import { ProjectCard } from "./project-card";

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.55, delay }}>{children}</motion.div>;
}

export function Highlights() {
  const items = ["Industry-Oriented Curriculum", "Hands-On Projects", "Modern AI Technologies", "Practical Learning Experience"];
  return <section className="border-y border-border bg-secondary/25"><div className="section-shell grid sm:grid-cols-2 lg:grid-cols-4">{items.map((item, index) => <div key={item} className="flex items-center gap-4 border-b border-border py-7 last:border-b-0 sm:border-b-0 sm:px-6 lg:border-r lg:last:border-r-0"><span className="font-display text-xs text-cyan">0{index + 1}</span><p className="text-sm font-medium text-secondary-foreground">{item}</p></div>)}</div></section>;
}

export function CoursesSection({ courses }: { courses: Course[] }) {
  return <section id="programmes" className="relative py-24 sm:py-32"><div className="section-shell"><Reveal><SectionHeading eyebrow="SEVEN PATHS. ONE FUTURE." title={<>Explore the future of <span className="text-gradient">technology.</span></>} description="Choose your path. Develop expertise. Build what comes next." /></Reveal><div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">{courses.map((course, index) => <Reveal key={course.slug} delay={(index % 3) * 0.07}><CourseCard course={course} /></Reveal>)}</div><Reveal className="mt-12 text-center"><Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold hover:bg-accent">Not sure where to begin? Talk to an advisor <ArrowRight className="size-4 text-cyan" /></Link></Reveal></div></section>;
}

const reasons = [
  { icon: Wrench, title: "Practical Learning", text: "Learn by building real projects." },
  { icon: Lightbulb, title: "Industry-Relevant Skills", text: "Study technologies used in modern businesses." },
  { icon: BrainCircuit, title: "AI-First Curriculum", text: "Understand and implement modern AI solutions." },
  { icon: FolderKanban, title: "Project-Based Training", text: "Build a portfolio of practical work." },
  { icon: ShieldCheck, title: "Expert Mentorship", text: "Learn through structured guidance." },
  { icon: BriefcaseBusiness, title: "Career Preparation", text: "Develop technical and professional skills." },
];

export function WhyNexora() {
  return <section className="bg-secondary/20 py-24 sm:py-32"><div className="section-shell"><Reveal><SectionHeading align="center" eyebrow="THE NEXORA APPROACH" title={<>Not just learning. <span className="text-gradient">Real-world transformation.</span></>} /></Reveal><div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3">{reasons.map(({ icon: Icon, title, text }, index) => <Reveal key={title} delay={index * 0.04} className="h-full"><div className="group h-full bg-card p-8 transition-colors hover:bg-accent"><div className="flex size-12 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-cyan transition-transform group-hover:-rotate-6 group-hover:scale-105"><Icon className="size-5" /></div><h3 className="mt-6 text-lg font-semibold">{title}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{text}</p></div></Reveal>)}</div></div></section>;
}

const journey = [
  { icon: Compass, title: "Explore", text: "Discover the right technology programme." },
  { icon: Lightbulb, title: "Learn", text: "Understand concepts through structured sessions." },
  { icon: Wrench, title: "Build", text: "Work on hands-on projects." },
  { icon: Rocket, title: "Implement", text: "Apply skills to real-world use cases." },
  { icon: ArrowUpRight, title: "Grow", text: "Develop your portfolio and prepare for career opportunities." },
];

export function LearningJourney() {
  return <section className="py-24 sm:py-32"><div className="section-shell"><Reveal><SectionHeading eyebrow="YOUR LEARNING JOURNEY" title={<>From curiosity to <span className="text-gradient">capability.</span></>} description="A clear path from choosing your direction to applying what you know." /></Reveal><div className="relative mt-16 grid gap-5 md:grid-cols-5"><div className="absolute left-[10%] right-[10%] top-7 hidden h-px bg-linear-to-r from-electric via-cyan to-neon opacity-50 md:block" />{journey.map(({ icon: Icon, title, text }, index) => <Reveal key={title} delay={index * 0.09}><div className="relative text-center"><div className="relative z-10 mx-auto flex size-14 items-center justify-center rounded-2xl border border-primary/40 bg-card text-cyan shadow-[0_0_30px_color-mix(in_oklab,var(--primary)_16%,transparent)]"><Icon className="size-5" /></div><p className="mt-6 text-[0.62rem] tracking-[0.2em] text-muted-foreground">STEP 0{index + 1}</p><h3 className="mt-2 text-lg font-semibold uppercase">{title}</h3><p className="mx-auto mt-3 max-w-[190px] text-xs leading-5 text-muted-foreground">{text}</p></div></Reveal>)}</div></div></section>;
}

export function ProjectsPreview() {
  return <section className="bg-secondary/20 py-24 sm:py-32"><div className="section-shell"><Reveal><div className="flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between"><SectionHeading eyebrow="EXAMPLE LEARNING PROJECTS" title={<>Build. Experiment. <span className="text-gradient">Create.</span></>} description="Explore the kinds of practical systems learners can use to turn concepts into working solutions." /><Link to="/projects" className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-cyan">View all projects <ArrowRight className="size-4" /></Link></div></Reveal><div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">{learningProjects.slice(0, 3).map((project, index) => <Reveal key={project.title} delay={index * 0.07}><ProjectCard project={project} /></Reveal>)}</div></div></section>;
}

export function AboutPreview() {
  return <section className="relative overflow-hidden py-24 sm:py-32"><div className="section-shell grid items-center gap-14 lg:grid-cols-2"><Reveal><div className="relative mx-auto aspect-square w-full max-w-md"><div className="absolute inset-8 rounded-full border border-primary/30 animate-orbit"><span className="absolute left-1/2 top-0 size-3 -translate-x-1/2 rounded-full bg-cyan shadow-[0_0_20px_var(--cyan)]" /></div><div className="absolute inset-20 rotate-45 rounded-[3rem] border border-neon/30 bg-primary/5 animate-soft-float" /><div className="absolute inset-0 flex items-center justify-center"><BrainCircuit className="size-28 text-cyan" strokeWidth={0.75} /></div><span className="glass-panel absolute bottom-8 right-0 rounded-full px-4 py-2 text-xs text-cyan">INTELLIGENCE, APPLIED.</span></div></Reveal><Reveal><SectionHeading eyebrow="ABOUT NEXORA" title={<>We are building the next generation of <span className="text-gradient">technology professionals.</span></>} description="Nexora Institute is focused on helping learners develop practical skills in Artificial Intelligence, Data Science, Analytics and emerging technologies. Our approach combines modern tools, real-world projects and structured learning to prepare individuals for a technology-driven world." /><Link to="/about" className="mt-8 inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold hover:bg-accent">Discover our approach <ArrowRight className="size-4 text-cyan" /></Link></Reveal></div></section>;
}

export function Testimonials({ testimonials }: { testimonials: SiteContent["testimonials"] }) {
  const [index, setIndex] = useState(0);
  const active = testimonials[index];
  return <section className="bg-secondary/20 py-24"><div className="section-shell"><Reveal><SectionHeading align="center" eyebrow="THE JOURNEY STARTS HERE" title="Real stories. Shared with care." description="Student experiences will appear here only after genuine testimonials are provided and approved." /></Reveal><Reveal className="mx-auto mt-12 max-w-3xl">{active ? <div className="glass-panel rounded-3xl p-8 text-center sm:p-12"><Quote className="mx-auto size-8 text-cyan" /><AnimatePresence mode="wait"><motion.figure key={index} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><blockquote className="mt-6 text-xl leading-8">“{active.quote}”</blockquote><figcaption className="mt-6 text-sm text-muted-foreground"><span className="font-medium text-foreground">{active.name}</span> · {active.programme}</figcaption></motion.figure></AnimatePresence>{testimonials.length > 1 && <div className="mt-8 flex justify-center gap-3"><button type="button" aria-label="Previous testimonial" onClick={() => setIndex((index - 1 + testimonials.length) % testimonials.length)} className="flex size-10 items-center justify-center rounded-full border border-border"><ArrowLeft className="size-4" /></button><button type="button" aria-label="Next testimonial" onClick={() => setIndex((index + 1) % testimonials.length)} className="flex size-10 items-center justify-center rounded-full border border-border"><ArrowRight className="size-4" /></button></div>}</div> : <div className="rounded-3xl border border-dashed border-border bg-card/40 px-8 py-12 text-center"><Quote className="mx-auto size-8 text-muted-foreground" /><h3 className="mt-5 text-xl font-semibold">Your learning story could begin here.</h3><p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-muted-foreground">We do not use invented reviews, ratings or learner identities. Genuine Nexora experiences will be added as they become available.</p><Link to="/courses" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan">Find your programme <ArrowRight className="size-4" /></Link></div>}</Reveal></div></section>;
}

export function FaqSection({ faqs }: { faqs: SiteContent["faqs"] }) {
  return <section className="py-24 sm:py-32"><div className="section-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr]"><Reveal><SectionHeading eyebrow="FREQUENTLY ASKED" title={<>Questions, meet <span className="text-gradient">clarity.</span></>} description="Everything you need to know before choosing your next step. For current fees or schedules, contact the enquiry team." /></Reveal><Reveal><div className="divide-y divide-border border-y border-border">{faqs.map((faq, index) => <details key={faq.question} className="group" open={index === 0}><summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-sm font-medium sm:text-base"><span>{faq.question}</span><ChevronDown className="size-4 shrink-0 text-cyan transition-transform group-open:rotate-180" /></summary><p className="max-w-2xl pb-6 text-sm leading-7 text-muted-foreground">{faq.answer}</p></details>)}</div></Reveal></div></section>;
}

export function ContactSection() {
  return <section id="contact" className="relative overflow-hidden bg-secondary/20 py-24 sm:py-32"><div className="absolute bottom-0 left-0 size-[420px] rounded-full bg-primary/10 blur-[130px]" /><div className="section-shell relative grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr]"><Reveal><SectionHeading eyebrow="START YOUR JOURNEY WITH NEXORA" title={<>Let’s build your future <span className="text-gradient">together.</span></>} description="Tell us where you are and where you want to go. We’ll help you explore the programme that fits your goals." /><div className="mt-8 space-y-4"><a href={whatsappUrl()} target="_blank" rel="noreferrer" className="glass-panel flex items-center gap-4 rounded-2xl p-5 hover:bg-accent"><span className="flex size-11 items-center justify-center rounded-xl bg-whatsapp/10 text-whatsapp"><MessageCircle className="size-5" /></span><span><span className="block text-sm font-semibold">WhatsApp the enquiry team</span><span className="mt-1 block text-xs text-muted-foreground">+91 8688623578</span></span><ArrowUpRight className="ml-auto size-4 text-muted-foreground" /></a><div className="glass-panel rounded-2xl p-5"><p className="text-sm font-semibold">Not sure which course fits?</p><p className="mt-2 text-sm leading-6 text-muted-foreground">Choose “Not sure — help me choose” in the form. Your goals matter more than having the perfect answer right now.</p></div></div></Reveal><Reveal delay={0.1}><EnquiryForm /></Reveal></div></section>;
}
