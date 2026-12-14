import { lazy, useEffect, useState } from "react";
import { ClientOnly, Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, MessageCircle, Sparkles } from "lucide-react";
import { whatsappUrl } from "@/lib/nexora";
import { NexoraMark } from "./logo";

const LazyHeroScene = lazy(() => import("./hero-scene"));

function SceneFallback() {
  return (
    <div className="relative flex size-full items-center justify-center" aria-hidden="true">
      <div className="absolute size-72 rounded-full border border-primary/30 animate-orbit" />
      <div className="absolute size-88 rounded-full border border-neon/20 rotate-45" />
      <div className="size-52 rounded-full bg-primary/15 blur-2xl animate-loader-pulse" />
      <NexoraMark className="absolute size-24 text-cyan" />
    </div>
  );
}

export function HeroVisual() {
  const reducedMotion = useReducedMotion();
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[580px]">
      <div className="absolute inset-10 rounded-full bg-primary/15 blur-3xl" />
      <ClientOnly fallback={<SceneFallback />}>
        <LazyHeroScene reducedMotion={Boolean(reducedMotion)} />
      </ClientOnly>
      <div className="glass-panel absolute bottom-[8%] left-0 rounded-2xl px-4 py-3 animate-soft-float">
        <div className="flex items-center gap-3"><span className="flex size-8 items-center justify-center rounded-lg bg-primary/15 text-cyan"><Sparkles className="size-4" /></span><div><p className="text-xs text-muted-foreground">LEARNING MODE</p><p className="text-sm font-medium">Build · Experiment · Create</p></div></div>
      </div>
      <div className="glass-panel absolute right-0 top-[15%] rounded-full border-cyan/30 px-4 py-2 text-xs font-medium tracking-wider text-cyan">AI · DATA · AUTOMATION</div>
    </div>
  );
}

export function HomeHero() {
  return (
    <section className="relative isolate flex min-h-[940px] items-center overflow-hidden pb-20 pt-32 lg:min-h-screen">
      <div className="grid-surface absolute inset-0 -z-20 opacity-45" />
      <div className="absolute left-[-10%] top-20 -z-10 size-[480px] rounded-full bg-primary/10 blur-[120px]" />
      <div className="absolute bottom-[-20%] right-[-10%] -z-10 size-[520px] rounded-full bg-neon/10 blur-[140px]" />
      <div className="section-shell grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }} className="relative z-10">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/35 bg-primary/10 px-4 py-2 text-[0.68rem] font-semibold tracking-[0.18em] text-cyan">
            <span className="size-1.5 rounded-full bg-cyan shadow-[0_0_12px_var(--cyan)]" /> THE NEXT GENERATION OF AI EDUCATION
          </div>
          <h1 className="max-w-3xl text-[clamp(3.1rem,6vw,5.9rem)] font-bold leading-[0.98] tracking-[-0.055em]">
            Master the technologies that will <span className="text-gradient">define tomorrow.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">From Data Analytics to Agentic AI, develop the skills, build real-world projects and become ready for the future of technology.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to="/courses" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[0_12px_40px_color-mix(in_oklab,var(--primary)_28%,transparent)] transition-transform hover:-translate-y-1">Explore Programmes <ArrowRight className="size-4" /></Link>
            <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border bg-secondary/50 px-6 py-3 text-sm font-semibold text-secondary-foreground backdrop-blur-md transition-colors hover:bg-accent"><MessageCircle className="size-4 text-whatsapp" /> Book Free Counselling</a>
          </div>
          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs text-muted-foreground">
            {["Industry-focused learning", "Practical projects", "Career-oriented programmes"].map((item) => <span key={item} className="inline-flex items-center gap-2"><Check className="size-3.5 text-cyan" />{item}</span>)}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.1 }}><HeroVisual /></motion.div>
      </div>
    </section>
  );
}

export function InitialPreloader() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (sessionStorage.getItem("nexora-initialized")) {
      setVisible(false);
      return;
    }
    if (reducedMotion) {
      setProgress(100);
      sessionStorage.setItem("nexora-initialized", "true");
      setVisible(false);
      return;
    }
    let frame = 0;
    const started = performance.now();
    const tick = (time: number) => {
      const next = Math.min(100, Math.round(((time - started) / 850) * 100));
      setProgress(next);
      if (next < 100) frame = requestAnimationFrame(tick);
      else {
        sessionStorage.setItem("nexora-initialized", "true");
        setVisible(false);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div data-testid="initial-preloader" exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center bg-background">
          <div className="w-72 text-center">
            <div className="relative mx-auto mb-8 flex size-32 items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-primary/30 animate-orbit" />
              <div className="absolute inset-3 rounded-full border border-neon/30 animate-loader-pulse" />
              <NexoraMark className="size-16 text-cyan" />
            </div>
            <p className="font-display text-xs font-semibold tracking-[0.24em] text-foreground">INITIALIZING THE FUTURE...</p>
            <div className="mt-6 h-px overflow-hidden bg-border"><div className="h-full bg-linear-to-r from-electric to-neon transition-[width]" style={{ width: `${progress}%` }} /></div>
            <p className="mt-3 text-right font-display text-xs text-muted-foreground">{progress}%</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
