import { lazy, useEffect, useState } from "react";
import { ClientOnly, Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, BrainCircuit, ChartNoAxesCombined, Check, MessageCircle, Workflow } from "lucide-react";
import { whatsappUrl } from "@/lib/nexora";
import { BeamsBackground } from "@/components/ui/beams-background";
import { NexoraMark } from "./logo";
const LazyHeroScene = lazy(() => import("./hero-scene"));
function SceneFallback() {
  return <div className="relative flex size-full items-center justify-center" aria-hidden="true"><div className="absolute size-72 rounded-full border border-primary/30 animate-orbit" /><div className="absolute size-88 rounded-full border border-neon/20 rotate-45" /><div className="size-52 rounded-full bg-primary/15 blur-2xl" /><NexoraMark className="absolute size-24 text-cyan" /></div>;
}
export function HeroVisual() {
  const reduced = useReducedMotion();
  return <div className="neural-installation relative mx-auto aspect-square w-full max-w-[640px]">
    <div className="neural-halo absolute inset-[15%] rounded-full" />
    <ClientOnly fallback={<SceneFallback />}><LazyHeroScene reducedMotion={Boolean(reduced)} /></ClientOnly>
    <div className="absolute left-[5%] top-[5%] text-[0.58rem] tracking-[0.2em] text-muted-foreground">NEXORA / NEURAL CORE <span className="ml-2 text-cyan">● LIVE</span></div>
    {[{ icon: BrainCircuit, title: "AI INTELLIGENCE", label: "Think beyond boundaries", cls: "right-0 top-[20%]", number: "01" }, { icon: ChartNoAxesCombined, title: "DATA ANALYTICS", label: "Find meaning in complexity", cls: "left-0 bottom-[23%]", number: "02" }, { icon: Workflow, title: "AUTOMATION", label: "Build what comes next", cls: "right-[3%] bottom-[4%]", number: "03" }].map(({icon: Icon, title, label, cls, number}) => <div key={title} className={`neural-panel glass-panel absolute rounded-xl p-3 sm:p-4 ${cls}`}><div className="flex items-center gap-3"><span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-cyan"><Icon className="size-4" /></span><div><p className="text-[0.6rem] font-semibold tracking-[0.12em]">{title}</p><p className="mt-1 hidden text-[0.6rem] text-muted-foreground sm:block">{label}</p></div><span className="ml-2 text-[0.55rem] text-muted-foreground">/{number}</span></div></div>)}
  </div>;
}
export function HomeHero() {
  const reduced = useReducedMotion();
  return <section className="cinematic-hero relative isolate overflow-hidden pb-12 pt-40 lg:pb-14 lg:pt-44">
    <BeamsBackground intensity="medium" />
    <div className="hero-horizon absolute inset-0 pointer-events-none" />
    <div className="section-shell relative grid items-center gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-0">
      <motion.div initial={reduced ? false : {opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.7}} className="relative z-10">
        <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-primary/30 bg-primary/5 px-3 py-2 text-[0.56rem] font-medium tracking-[0.18em] text-secondary-foreground sm:text-[0.6rem]"><span className="size-1.5 rounded-full bg-cyan shadow-[0_0_12px_var(--cyan)]" /> THE NEXT GENERATION OF AI EDUCATION</div>
        <h1 className="hero-title font-bold tracking-[-0.06em]">Master the<br />technologies<br />that will <span className="text-cyan">define</span><br /><span className="tomorrow-gradient">tomorrow.</span></h1>
        <p className="mt-7 max-w-[480px] text-sm leading-7 text-muted-foreground sm:text-base">From Data Analytics to Agentic AI, develop the skills, build real-world projects and become ready for the future of technology.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row"><Link to="/courses" className="primary-cta group inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-5 py-3 text-xs font-semibold text-primary-foreground">Explore Our Programmes <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></Link><a href={whatsappUrl()} target="_blank" rel="noreferrer" className="glass-panel inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold transition-colors hover:border-cyan/40"><MessageCircle className="size-4 text-cyan" /> Book Free Counselling</a></div>
        <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[0.62rem] text-muted-foreground">{["Practical learning", "Real-world projects", "AI-first approach"].map(item => <span key={item} className="inline-flex items-center gap-1.5"><Check className="size-3 text-cyan" />{item}</span>)}</div>
      </motion.div>
      <motion.div initial={reduced ? false : {opacity:0,scale:0.94}} animate={{opacity:1,scale:1}} transition={{duration:0.9}}><HeroVisual /></motion.div>
    </div>
    <div className="section-shell relative mt-14 flex items-center justify-between border-t border-border/60 pt-6"><p className="text-[0.56rem] font-medium tracking-[0.21em] text-muted-foreground">BUILD THE FUTURE. <span className="text-secondary-foreground">MASTER INTELLIGENCE.</span></p><a href="#programmes" className="inline-flex items-center gap-3 text-[0.55rem] tracking-[0.18em] text-muted-foreground">SCROLL TO EXPLORE <ArrowDown className="size-3 text-cyan" /></a></div>
  </section>;
}
export function InitialPreloader() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    if (sessionStorage.getItem("nexora-initialized") || reduced) { setVisible(false); return; }
    // The application is hydrated and ready; no fabricated loading timer.
    const frame = requestAnimationFrame(() => { sessionStorage.setItem("nexora-initialized", "true"); setVisible(false); });
    return () => cancelAnimationFrame(frame);
  }, [reduced]);
  return <AnimatePresence>{visible && <motion.div data-testid="initial-preloader" exit={{opacity:0}} transition={{duration:reduced ? 0 : 0.3}} className="fixed inset-0 z-[100] flex items-center justify-center bg-background"><BeamsBackground intensity="low" /><div className="relative w-72 text-center"><div className="relative mx-auto mb-8 flex size-32 items-center justify-center"><div className="absolute inset-0 rounded-full border border-primary/40 animate-orbit" /><div className="absolute inset-3 rounded-full border border-neon/40 animate-loader-pulse" /><NexoraMark className="size-16 text-cyan" /></div><p className="font-display text-xs font-semibold tracking-[0.2em]">INITIALIZING THE FUTURE</p><div className="mt-6 h-px bg-linear-to-r from-electric via-cyan to-neon" /><p className="mt-5 text-[0.55rem] tracking-[0.2em] text-muted-foreground">INTELLIGENCE. INNOVATION. IMPACT.</p></div></motion.div>}</AnimatePresence>;
}
