import { PageHero } from "./page-hero";
import { NEXORA_PHONE, whatsappUrl } from "@/lib/nexora";

const privacy = [
  ["Information we collect", "When you submit an enquiry, Nexora Institute collects the name, email address, phone number, course interest, qualification and message you choose to provide. Administrator accounts also use authentication information needed for secure sign-in."],
  ["How information is used", "Enquiry details are used to respond to your request, provide programme information and manage follow-up conversations. We do not publish your enquiry or make your contact details publicly visible."],
  ["AI assistant and WhatsApp", "Questions sent to the AI assistant are processed to generate a response. Do not include sensitive personal, financial or confidential information in chat. If you continue on WhatsApp, WhatsApp’s own privacy terms also apply."],
  ["Storage and access", "Enquiries are stored in Nexora’s secured backend. Access is limited through authentication and administrator permissions. We keep information only as long as needed for legitimate enquiry and operational purposes."],
  ["Your choices", "You can ask the Nexora team to correct or discuss the information you submitted. Use the phone or WhatsApp contact below for privacy-related requests."],
];

const terms = [
  ["Website information", "This website introduces Nexora Institute’s educational programmes and learning approach. Programme schedules, current fees, certification arrangements and other operational details must be confirmed directly with the enquiry team."],
  ["No guaranteed outcomes", "Course descriptions and example projects explain learning opportunities, not guaranteed employment, placement, income, certification or business outcomes. Your progress depends on factors including participation, practice and prior experience."],
  ["Example projects and testimonials", "Items labelled as example learning projects are illustrative and are not represented as completed student work. Testimonials are published only when genuine content has been supplied and approved."],
  ["Acceptable use", "Do not misuse the website, attempt unauthorised administrator access, disrupt services or submit unlawful, harmful or misleading content through forms or chat."],
  ["External services", "WhatsApp and AI processing are provided through external services. Their availability and terms can affect those features. Nexora’s core programme information remains available through the website and phone."],
];

export function LegalPage({ type }: { type: "privacy" | "terms" }) {
  const isPrivacy = type === "privacy";
  const sections = isPrivacy ? privacy : terms;
  return <><PageHero eyebrow={isPrivacy ? "PRIVACY POLICY" : "TERMS & CONDITIONS"} title={isPrivacy ? <>Your information, handled <span className="text-gradient">with care.</span></> : <>Clear expectations for <span className="text-gradient">your Nexora journey.</span></>} description={isPrivacy ? "How enquiry and administrator information is collected, used and protected on this website." : "The terms that apply when using the Nexora Institute website and its enquiry services."} /><section className="pb-28"><div className="section-shell max-w-4xl"><div className="space-y-5">{sections.map(([title, body]) => <article key={title} className="glass-panel rounded-2xl p-6 sm:p-8"><h2 className="text-xl font-semibold">{title}</h2><p className="mt-3 text-sm leading-7 text-muted-foreground">{body}</p></article>)}</div><div className="mt-10 rounded-2xl border border-primary/25 bg-primary/5 p-6"><h2 className="text-lg font-semibold">Questions?</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">Contact Nexora Institute on {NEXORA_PHONE} or <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="text-cyan underline underline-offset-4">continue on WhatsApp</a>.</p></div></div></section></>;
}
