import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export function BeamsBackground({ intensity = "medium", className }: { intensity?: "low" | "medium" | "high"; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext("2d");
    if (!element || !context) return;
    let width = 0, height = 0, frame = 0, last = 0, phase = 0;
    let inView = true;
    const draw = () => {
      context.clearRect(0, 0, width, height);
      const styles = getComputedStyle(element);
      const colors = [styles.getPropertyValue("--cyan"), styles.getPropertyValue("--electric"), styles.getPropertyValue("--neon")];
      const count = width < 640 ? 3 : 6;
      context.globalAlpha = intensity === "high" ? 0.24 : intensity === "medium" ? 0.15 : 0.08;
      for (let index = 0; index < count; index++) {
        const x = width * ((index + 0.6) / count) + Math.sin(phase * 0.25 + index) * width * 0.06;
        context.save();
        context.translate(x, height * 0.38);
        context.rotate(-0.38 + Math.sin(index * 2) * 0.12);
        const gradient = context.createLinearGradient(-65, 0, 65, 0);
        gradient.addColorStop(0, "transparent");
        gradient.addColorStop(0.5, colors[index % colors.length]?.trim() || "transparent");
        gradient.addColorStop(1, "transparent");
        context.fillStyle = gradient;
        context.fillRect(-65, -height, 130, height * 2.5);
        context.restore();
      }
      context.globalAlpha = 0.45;
      context.fillStyle = colors[0]?.trim() || "transparent";
      for (let i = 0; i < (width < 640 ? 16 : 35); i++) {
        const x = ((i * 137.5) % width);
        const y = (i * 73.7 + phase * (i % 3 + 1)) % height;
        context.beginPath(); context.arc(x, y, i % 4 === 0 ? 1.2 : 0.6, 0, Math.PI * 2); context.fill();
      }
      context.globalAlpha = 1;
    };
    const tick = (time: number) => {
      if (document.hidden || !inView || reduced) { frame = 0; return; }
      if (time - last > 50) { phase += 0.05; draw(); last = time; }
      frame = requestAnimationFrame(tick);
    };
    const start = () => { if (!frame && !document.hidden && inView && !reduced) frame = requestAnimationFrame(tick); };
    const resize = () => {
      const bounds = element.getBoundingClientRect(); width = Math.max(1, bounds.width); height = Math.max(1, bounds.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      element.width = Math.round(width * dpr); element.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0); draw(); start();
    };
    const observer = new ResizeObserver(resize); observer.observe(element);
    const intersection = new IntersectionObserver(([entry]) => { inView = Boolean(entry?.isIntersecting); start(); }); intersection.observe(element);
    document.addEventListener("visibilitychange", start);
    resize();
    return () => { cancelAnimationFrame(frame); observer.disconnect(); intersection.disconnect(); document.removeEventListener("visibilitychange", start); };
  }, [intensity, reduced]);
  return <div aria-hidden="true" className={cn("beams-atmosphere absolute inset-0 overflow-hidden pointer-events-none", className)}><canvas ref={canvas} data-testid="beams-background" className="size-full" /></div>;
}
