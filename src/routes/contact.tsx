import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/nexora/enquiry-form";
import { PageHero } from "@/components/nexora/page-hero";
import { NEXORA_PHONE, whatsappUrl } from "@/lib/nexora";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact Nexora Institute | Free Course Counselling", "Ask about Nexora AI and technology programmes, request free counselling or contact the enquiry team on WhatsApp and phone."),
  component: ContactPage,
});

function ContactPage() {
  return <><PageHero eyebrow="LET’S BUILD YOUR FUTURE TOGETHER" title={<>Your next step starts with <span className="text-gradient">a conversation.</span></>} description="Tell us your interests, background and goals. The Nexora enquiry team can help you compare programmes and share current course details." /><section className="pb-28"><div className="section-shell grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr]"><div><h2 className="text-2xl font-semibold">Talk to Nexora directly.</h2><p className="mt-4 text-sm leading-7 text-muted-foreground">Use whichever channel works for you. WhatsApp is the quickest way to continue a course enquiry with the team.</p><div className="mt-8 space-y-4"><a href={whatsappUrl()} target="_blank" rel="noreferrer" className="glass-panel flex items-center gap-4 rounded-2xl p-5 hover:bg-accent"><span className="flex size-12 items-center justify-center rounded-xl bg-whatsapp/10 text-whatsapp"><MessageCircle className="size-5" /></span><span><span className="block text-sm font-semibold">WhatsApp Nexora</span><span className="mt-1 block text-xs text-muted-foreground">Open a pre-filled programme enquiry</span></span></a><a href={`tel:${NEXORA_PHONE.replace(/\s/g, "")}`} className="glass-panel flex items-center gap-4 rounded-2xl p-5 hover:bg-accent"><span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-cyan"><Phone className="size-5" /></span><span><span className="block text-sm font-semibold">{NEXORA_PHONE}</span><span className="mt-1 block text-xs text-muted-foreground">Phone the enquiry team</span></span></a></div><div className="mt-8 rounded-2xl border border-border p-5"><p className="text-sm font-semibold">Prefer to explore first?</p><p className="mt-2 text-sm leading-6 text-muted-foreground">Open the Nexora AI Assistant at the bottom-right of any public page for programme comparisons and beginner guidance.</p></div></div><EnquiryForm /></div></section></>;
}
