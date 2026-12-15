import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Linkedin, Menu, MessageCircle, X } from "lucide-react";
import { courses } from "@/data/courses";
import { NEXORA_PHONE, whatsappUrl } from "@/lib/nexora";
import { NexoraLogo } from "./logo";

const navigation = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Courses", to: "/courses" },
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 30);
    update(); window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header className={`floating-header fixed inset-x-0 top-0 z-50 backdrop-blur-xl ${scrolled ? "bg-background/95" : "bg-background/60"}`}>
      <div className="section-shell flex h-[72px] items-center justify-between gap-6">
        <NexoraLogo />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.to} to={item.to} className="text-sm text-muted-foreground transition-colors hover:text-foreground" activeProps={{ className: "text-sm font-medium text-cyan" }}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:block">
          <Link to="/contact" className="inline-flex items-center gap-2 primary-cta rounded-full px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5">
            Talk to an Advisor <ArrowUpRight className="size-4" />
          </Link>
        </div>
        <button type="button" className="inline-flex size-11 items-center justify-center rounded-full border border-border lg:hidden" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label={open ? "Close navigation" : "Open navigation"}>
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {open && (
        <nav className="rounded-b-2xl border-t border-border bg-popover/95 px-6 py-5 lg:hidden" aria-label="Mobile navigation">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navigation.map((item) => (
              <Link key={item.to} to={item.to} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-base text-secondary-foreground hover:bg-accent">
                {item.label}
              </Link>
            ))}
            <Link to="/contact" onClick={() => setOpen(false)} className="mt-3 rounded-xl bg-primary px-4 py-3 text-center font-semibold text-primary-foreground">Book Free Counselling</Link>
          </div>
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/25">
      <div className="section-shell grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1.2fr_0.9fr]">
        <div>
          <NexoraLogo />
          <p className="mt-5 max-w-xs text-sm leading-7 text-muted-foreground">Empowering the next generation through AI, innovation and technology.</p>
          <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-cyan hover:text-foreground"><MessageCircle className="size-4" /> {NEXORA_PHONE}</a>
        </div>
        <div>
          <h2 className="text-sm font-semibold tracking-widest text-foreground">EXPLORE</h2>
          <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
            {navigation.map((item) => <li key={item.to}><Link to={item.to} className="hover:text-cyan">{item.label === "Courses" ? "Courses" : item.label === "Home" ? "Home" : item.label}</Link></li>)}
            <li><Link to="/privacy" className="hover:text-cyan">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-cyan">Terms & Conditions</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold tracking-widest text-foreground">PROGRAMMES</h2>
          <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
            {courses.map((course) => <li key={course.slug}><Link to="/courses/$courseSlug" params={{ courseSlug: course.slug }} className="hover:text-cyan">{course.shortTitle}</Link></li>)}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold tracking-widest text-foreground">CONNECT</h2>
          <p className="mt-5 text-sm leading-6 text-muted-foreground">Questions about your next step? Our enquiry team is available on WhatsApp and phone.</p>
          <a href={`tel:${NEXORA_PHONE.replace(/\s/g, "")}`} className="mt-4 block text-sm text-foreground">{NEXORA_PHONE}</a>
          <div className="mt-5 flex gap-2">
            <span className="inline-flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground" aria-label="Social links will be added soon"><Linkedin className="size-4" /></span>
          </div>
          <Link to="/auth" className="mt-6 inline-block text-xs text-muted-foreground hover:text-foreground">Administrator sign in</Link>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="section-shell flex flex-col gap-2 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Nexora Institute. All rights reserved.</p>
          <p>Build the future. Master intelligence.</p>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFloat() {
  return (
    <a href={whatsappUrl()} target="_blank" rel="noreferrer" aria-label="Chat with Nexora on WhatsApp" className="fixed bottom-5 left-5 z-40 inline-flex size-13 items-center justify-center rounded-full bg-whatsapp text-primary-foreground shadow-xl transition-transform hover:-translate-y-1">
      <MessageCircle className="size-6" />
    </a>
  );
}

export function PublicShell({ children }: { children: ReactNode }) {
  return <><SiteHeader /><main>{children}</main><SiteFooter /><WhatsAppFloat /></>;
}
