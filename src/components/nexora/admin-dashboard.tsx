import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getRouteApi } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Download, FileDown, LoaderCircle, LogOut, RefreshCw, Save, Search, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { courses } from "@/data/courses";
import { getAdminDashboard, getAdminEnquiryExport, updateEnquiryStatus, updateSiteContent } from "@/lib/admin.functions";
import { courseOverridesSchema, defaultSiteContent, faqSchema, settingsSchema, testimonialSchema, type SiteContent } from "@/lib/content";
import { enquiryStatuses } from "@/lib/enquiry";
import { downloadBlob } from "@/lib/nexora";
import { supabase } from "@/integrations/supabase/client";
import { NexoraLogo } from "./logo";

const adminRoute = getRouteApi("/_authenticated/admin");

type EnquiryRow = { id: string; full_name: string; email: string; phone: string; course: string; qualification: string; message: string; status: string; created_at: string };
type ExportRow = EnquiryRow;

function csvCell(value: string) {
  const safe = /^[=+\-@]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function AdminDashboard() {
  const search = adminRoute.useSearch();
  const navigate = adminRoute.useNavigate();
  const queryClient = useQueryClient();
  const fetchDashboard = useServerFn(getAdminDashboard);
  const fetchExport = useServerFn(getAdminEnquiryExport);
  const [exportRows, setExportRows] = useState<ExportRow[] | null>(null);
  const dashboard = useQuery({
    queryKey: ["admin-dashboard", search.q, search.course, search.status],
    queryFn: () => fetchDashboard({ data: { search: search.q, course: search.course, status: search.status } }),
  });
  const exportMutation = useMutation({
    mutationFn: () => fetchExport(),
    onSuccess: (result) => { setExportRows(result.rows); toast.success(`${result.rows.length} enquiries ready to download.`); },
    onError: () => toast.error("The export could not be prepared."),
  });

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    await navigate({ to: "/auth", replace: true });
  }

  function updateUrl(values: { tab?: string; q?: string; course?: string; status?: string }) {
    void navigate({ to: ".", search: (previous) => ({ ...previous, ...values }), replace: true });
  }

  if (dashboard.isPending) return <AdminFrame onSignOut={signOut}><div className="flex min-h-[50vh] items-center justify-center gap-3 text-sm text-muted-foreground"><LoaderCircle className="size-5 animate-spin text-cyan" /> Verifying administrator access…</div></AdminFrame>;
  if (dashboard.isError) return <AdminFrame onSignOut={signOut}><div className="flex min-h-[50vh] flex-col items-center justify-center text-center"><h1 className="text-2xl font-semibold">The dashboard could not load</h1><p className="mt-3 text-sm text-muted-foreground">Your private data has not been displayed.</p><button type="button" onClick={() => void dashboard.refetch()} className="mt-6 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">Try again</button></div></AdminFrame>;
  if (!dashboard.data.isAdmin) return <AdminFrame onSignOut={signOut}><div className="glass-panel mx-auto mt-20 max-w-lg rounded-3xl p-8 text-center"><ShieldCheck className="mx-auto size-9 text-cyan" /><h1 className="mt-5 text-2xl font-semibold">Administrator activation required</h1><p className="mt-4 text-sm leading-7 text-muted-foreground">Your account is signed in, but it does not have an administrator role. No enquiry data or content controls are available until the site owner activates this account.</p></div></AdminFrame>;

  const { enquiries, content } = dashboard.data;
  const activeTab = search.tab === "content" ? "content" : "enquiries";

  function downloadCsv() {
    if (!exportRows) return;
    const headers = ["Full name", "Email", "Phone", "Course", "Qualification", "Message", "Status", "Submitted"];
    const lines = exportRows.map((row) => [row.full_name, row.email, row.phone, row.course, row.qualification, row.message, row.status, row.created_at].map(csvCell).join(","));
    const blob = new Blob([[headers.map(csvCell).join(","), ...lines].join("\n")], { type: "text/csv;charset=utf-8" });
    downloadBlob(blob, "nexora-enquiries.csv");
  }

  return <AdminFrame onSignOut={signOut}><div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-xs tracking-[0.2em] text-cyan">PROTECTED WORKSPACE</p><h1 className="mt-2 text-3xl font-semibold">Nexora administration</h1></div><div className="flex rounded-full border border-border bg-secondary/40 p-1"><button type="button" onClick={() => updateUrl({ tab: "enquiries" })} className={`rounded-full px-4 py-2 text-xs font-medium ${activeTab === "enquiries" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>Enquiries</button><button type="button" onClick={() => updateUrl({ tab: "content" })} className={`rounded-full px-4 py-2 text-xs font-medium ${activeTab === "content" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>Website content</button></div></div>{activeTab === "enquiries" ? <section className="mt-8"><div className="glass-panel grid gap-3 rounded-2xl p-4 md:grid-cols-[1fr_220px_160px_auto]"><label className="relative"><span className="sr-only">Search enquiries by name</span><Search className="absolute left-3 top-3.5 size-4 text-muted-foreground" /><input value={search.q} onChange={(event) => updateUrl({ q: event.target.value })} className="form-field pl-9" placeholder="Search by name" /></label><label><span className="sr-only">Filter by course</span><select value={search.course} onChange={(event) => updateUrl({ course: event.target.value })} className="form-field"><option value="">All programmes</option>{courses.map((course) => <option key={course.slug} value={course.title}>{course.shortTitle}</option>)}</select></label><label><span className="sr-only">Filter by status</span><select value={search.status} onChange={(event) => updateUrl({ status: event.target.value })} className="form-field"><option value="">All statuses</option>{enquiryStatuses.map((status) => <option key={status}>{status}</option>)}</select></label><div className="flex gap-2">{exportRows ? <button type="button" onClick={downloadCsv} className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 text-xs font-semibold text-primary-foreground"><Download className="size-4" /> Download CSV</button> : <button type="button" onClick={() => exportMutation.mutate()} disabled={exportMutation.isPending} className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-4 text-xs font-semibold">{exportMutation.isPending ? <LoaderCircle className="size-4 animate-spin" /> : <FileDown className="size-4" />} Prepare CSV</button>}</div></div><div className="mt-5 flex items-center justify-between text-xs text-muted-foreground"><p>Showing {enquiries.length} most recent matching enquiries</p><button type="button" onClick={() => void dashboard.refetch()} aria-label="Refresh enquiries" className="flex size-9 items-center justify-center rounded-full border border-border"><RefreshCw className="size-3.5" /></button></div><div className="mt-4 space-y-3">{enquiries.length === 0 ? <div className="glass-panel rounded-2xl p-12 text-center text-sm text-muted-foreground">No enquiries match these filters.</div> : enquiries.map((enquiry) => <EnquiryCard key={enquiry.id} enquiry={enquiry} />)}</div></section> : <ContentEditors rows={content} />}</AdminFrame>;
}

function AdminFrame({ children, onSignOut }: { children: React.ReactNode; onSignOut: () => void }) {
  return <main className="min-h-screen bg-background"><header className="border-b border-border bg-secondary/20"><div className="section-shell flex h-20 items-center justify-between"><NexoraLogo /><button type="button" onClick={onSignOut} className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs text-muted-foreground hover:text-foreground"><LogOut className="size-3.5" /> Sign out</button></div></header><div className="section-shell py-10">{children}</div></main>;
}

function EnquiryCard({ enquiry }: { enquiry: EnquiryRow }) {
  const queryClient = useQueryClient();
  const update = useServerFn(updateEnquiryStatus);
  const mutation = useMutation({
    mutationFn: (status: (typeof enquiryStatuses)[number]) => update({ data: { id: enquiry.id, status } }),
    onSuccess: () => { void queryClient.invalidateQueries({ queryKey: ["admin-dashboard"] }); toast.success("Enquiry status updated."); },
    onError: () => toast.error("Status could not be updated."),
  });
  return <article className="glass-panel rounded-2xl p-5"><div className="grid gap-5 lg:grid-cols-[1.1fr_1fr_auto]"><div><h2 className="font-display text-lg font-semibold">{enquiry.full_name}</h2><p className="mt-1 text-xs text-muted-foreground">{new Date(enquiry.created_at).toLocaleString()}</p><div className="mt-3 flex flex-wrap gap-3 text-xs"><a href={`mailto:${enquiry.email}`} className="text-cyan">{enquiry.email}</a><a href={`tel:${enquiry.phone}`} className="text-cyan">{enquiry.phone}</a></div></div><div className="text-sm"><p className="font-medium">{enquiry.course}</p><p className="mt-1 text-xs text-muted-foreground">{enquiry.qualification}</p>{enquiry.message && <p className="mt-3 text-xs leading-5 text-muted-foreground">{enquiry.message}</p>}</div><label className="text-xs text-muted-foreground">Status<select value={enquiry.status} disabled={mutation.isPending} onChange={(event) => mutation.mutate(event.target.value as (typeof enquiryStatuses)[number])} className="form-field mt-2 min-w-36">{enquiryStatuses.map((status) => <option key={status}>{status}</option>)}</select></label></div></article>;
}

function ContentEditors({ rows }: { rows: { key: string; value: unknown }[] }) {
  const [courseSlug, setCourseSlug] = useState(courses[0]?.slug ?? "");
  const valueFor = (key: string) => rows.find((row) => row.key === key)?.value;
  const overridesResult = courseOverridesSchema.safeParse(valueFor("course_overrides") ?? {});
  const faqsResult = faqSchema.array().safeParse(valueFor("faqs") ?? defaultSiteContent.faqs);
  const testimonialsResult = testimonialSchema.array().safeParse(valueFor("testimonials") ?? []);
  const settingsResult = settingsSchema.safeParse(valueFor("settings") ?? defaultSiteContent.settings);
  return <div className="mt-10 grid gap-8"><section><p className="text-xs tracking-[0.2em] text-cyan">PROGRAMMES</p><h2 className="mt-2 text-2xl font-semibold">Course descriptions & modules</h2><div className="mt-5"><label className="text-xs font-medium">Choose a programme<select value={courseSlug} onChange={(event) => setCourseSlug(event.target.value)} className="form-field mt-2 max-w-xl">{courses.map((course) => <option key={course.slug} value={course.slug}>{course.title}</option>)}</select></label></div><CourseEditor key={courseSlug} courseSlug={courseSlug} overrides={overridesResult.success ? overridesResult.data : {}} /></section><div className="border-t border-border" /><ListEditor keyName="faqs" title="Frequently asked questions" description="One FAQ per line: Question | Answer" initial={(faqsResult.success ? faqsResult.data : []).map((item) => `${item.question} | ${item.answer}`).join("\n")} /><div className="border-t border-border" /><ListEditor keyName="testimonials" title="Genuine student testimonials" description="One testimonial per line: Name | Programme | Genuine quote. Leave empty until real reviews are available." initial={(testimonialsResult.success ? testimonialsResult.data : []).map((item) => `${item.name} | ${item.programme} | ${item.quote}`).join("\n")} /><div className="border-t border-border" />{settingsResult.success && <SettingsEditor settings={settingsResult.data} />}</div>;
}

function CourseEditor({ courseSlug, overrides }: { courseSlug: string; overrides: SiteContent["course_overrides"] }) {
  const course = courses.find((item) => item.slug === courseSlug) ?? courses[0];
  const existing = overrides[courseSlug];
  const [description, setDescription] = useState(existing?.description ?? course?.description ?? "");
  const [modules, setModules] = useState((existing?.modules ?? course?.modules ?? []).map((module) => `${module.title} | ${module.description}`).join("\n"));
  const save = useServerFn(updateSiteContent);
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (value: SiteContent["course_overrides"]) => save({ data: { key: "course_overrides", value } }),
    onSuccess: () => { void queryClient.invalidateQueries(); toast.success("Course content updated."); },
    onError: () => toast.error("Course content could not be saved. Check the text and try again."),
  });
  function submit() {
    try {
      const parsedModules = parsePipeLines(modules).map(([title, description]) => ({ title: title ?? "", description: description ?? "" }));
      const next = { ...overrides, [courseSlug]: { description, modules: parsedModules } };
      mutation.mutate(next);
    } catch { toast.error("Use one module per line: Module title | Description"); }
  }
  return <div className="glass-panel mt-5 rounded-2xl p-5"><label className="text-xs font-medium">Short course description<textarea value={description} onChange={(event) => setDescription(event.target.value)} rows={4} className="form-field mt-2" /></label><label className="mt-5 block text-xs font-medium">Modules <span className="font-normal text-muted-foreground">(one per line: Module title | Description)</span><textarea value={modules} onChange={(event) => setModules(event.target.value)} rows={8} className="form-field mt-2 font-mono text-xs" /></label><SaveButton pending={mutation.isPending} onClick={submit} /></div>;
}

function ListEditor({ keyName, title, description, initial }: { keyName: "faqs" | "testimonials"; title: string; description: string; initial: string }) {
  const [text, setText] = useState(initial);
  const save = useServerFn(updateSiteContent);
  const queryClient = useQueryClient();
  const faqMutation = useMutation({ mutationFn: (value: SiteContent["faqs"]) => save({ data: { key: "faqs", value } }), onSuccess: () => { void queryClient.invalidateQueries(); toast.success("FAQs updated."); }, onError: () => toast.error("FAQs could not be saved.") });
  const testimonialMutation = useMutation({ mutationFn: (value: SiteContent["testimonials"]) => save({ data: { key: "testimonials", value } }), onSuccess: () => { void queryClient.invalidateQueries(); toast.success("Testimonials updated."); }, onError: () => toast.error("Testimonials could not be saved.") });
  function submit() {
    try {
      const lines = parsePipeLines(text);
      if (keyName === "faqs") faqMutation.mutate(lines.map(([question, answer]) => ({ question: question ?? "", answer: answer ?? "" })));
      else testimonialMutation.mutate(lines.map(([name, programme, ...quote]) => ({ name: name ?? "", programme: programme ?? "", quote: quote.join(" | ") })));
    } catch { toast.error("Check that every non-empty line contains the required | separators."); }
  }
  const pending = keyName === "faqs" ? faqMutation.isPending : testimonialMutation.isPending;
  return <section><p className="text-xs tracking-[0.2em] text-cyan">EDITABLE CONTENT</p><h2 className="mt-2 text-2xl font-semibold">{title}</h2><p className="mt-2 text-xs text-muted-foreground">{description}</p><textarea value={text} onChange={(event) => setText(event.target.value)} rows={keyName === "faqs" ? 10 : 5} className="form-field mt-5 font-mono text-xs" placeholder={keyName === "testimonials" ? "No genuine testimonials have been added." : ""} /><SaveButton pending={pending} onClick={submit} /></section>;
}

function SettingsEditor({ settings }: { settings: SiteContent["settings"] }) {
  const [phone, setPhone] = useState(settings.phone);
  const [whatsapp, setWhatsapp] = useState(settings.whatsapp);
  const [email, setEmail] = useState(settings.email ?? "");
  const [socials, setSocials] = useState(settings.socials.map((social) => `${social.label} | ${social.url}`).join("\n"));
  const save = useServerFn(updateSiteContent);
  const queryClient = useQueryClient();
  const mutation = useMutation({ mutationFn: (value: SiteContent["settings"]) => save({ data: { key: "settings", value } }), onSuccess: () => { void queryClient.invalidateQueries(); toast.success("Contact settings updated."); }, onError: () => toast.error("Settings could not be saved. Check URLs and email format.") });
  function submit() {
    try {
      const socialValues = parsePipeLines(socials).map(([label, url]) => ({ label: label ?? "", url: url ?? "" }));
      mutation.mutate({ phone, whatsapp, email: email.trim() || null, socials: socialValues });
    } catch { toast.error("Use one social link per line: Label | Full https:// URL"); }
  }
  return <section><p className="text-xs tracking-[0.2em] text-cyan">CONTACT & SOCIAL</p><h2 className="mt-2 text-2xl font-semibold">Contact information</h2><div className="mt-5 grid gap-4 sm:grid-cols-2"><label className="text-xs font-medium">Public phone<input value={phone} onChange={(event) => setPhone(event.target.value)} className="form-field mt-2" /></label><label className="text-xs font-medium">WhatsApp country code + number<input value={whatsapp} onChange={(event) => setWhatsapp(event.target.value)} className="form-field mt-2" /></label><label className="text-xs font-medium sm:col-span-2">Public email <span className="font-normal text-muted-foreground">(optional)</span><input type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="form-field mt-2" placeholder="Leave empty to keep email off the site" /></label><label className="text-xs font-medium sm:col-span-2">Social links <span className="font-normal text-muted-foreground">(Label | Full URL, one per line)</span><textarea value={socials} onChange={(event) => setSocials(event.target.value)} rows={4} className="form-field mt-2 font-mono text-xs" placeholder="LinkedIn | https://www.linkedin.com/company/…" /></label></div><SaveButton pending={mutation.isPending} onClick={submit} /></section>;
}

function SaveButton({ pending, onClick }: { pending: boolean; onClick: () => void }) {
  return <button type="button" onClick={onClick} disabled={pending} className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-xs font-semibold text-primary-foreground disabled:opacity-50">{pending ? <LoaderCircle className="size-4 animate-spin" /> : <Save className="size-4" />} Save changes</button>;
}

function parsePipeLines(text: string) {
  const lines = text.split("\n").map((line) => line.trim()).filter(Boolean);
  if (lines.some((line) => !line.includes("|"))) throw new Error("Invalid line format");
  return lines.map((line) => line.split("|").map((part) => part.trim()));
}
