import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { enquiryStatuses } from "./enquiry";
import { courseOverridesSchema, faqSchema, settingsSchema, testimonialSchema, type SiteContentKey } from "./content";

const dashboardFilterSchema = z.object({
  search: z.string().trim().max(120).default(""),
  course: z.string().trim().max(160).default(""),
  status: z.string().trim().max(30).default(""),
});

export const getAdminDashboard = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) => dashboardFilterSchema.parse(data))
  .handler(async ({ context, data }) => {
    const { data: isAdmin, error: roleError } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (roleError) throw new Error("Could not verify administrator access");
    if (!isAdmin) return { isAdmin: false as const };

    let query = context.supabase.from("course_enquiries").select("*").order("created_at", { ascending: false }).order("id", { ascending: false }).range(0, 99);
    if (data.search) query = query.ilike("full_name", `%${data.search.replace(/[%_]/g, "")}%`);
    if (data.course) query = query.eq("course", data.course);
    if (enquiryStatuses.includes(data.status as (typeof enquiryStatuses)[number])) query = query.eq("status", data.status);
    const [{ data: enquiries, error }, { data: contentRows, error: contentError }] = await Promise.all([
      query,
      context.supabase.from("site_content").select("key, value, updated_at"),
    ]);
    if (error || contentError) throw new Error("Could not load the administrator dashboard");
    return { isAdmin: true as const, enquiries: enquiries ?? [], content: contentRows ?? [] };
  });

export const updateEnquiryStatus = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) => z.object({ id: z.string().uuid(), status: z.enum(enquiryStatuses) }).parse(data))
  .handler(async ({ context, data }) => {
    const { data: isAdmin } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (!isAdmin) throw new Error("Administrator access required");
    const { error } = await context.supabase.from("course_enquiries").update({ status: data.status }).eq("id", data.id);
    if (error) throw new Error("Could not update the enquiry status");
    return { ok: true };
  });

const contentValueSchemas = {
  settings: settingsSchema,
  testimonials: z.array(testimonialSchema).max(50),
  faqs: z.array(faqSchema).max(50),
  course_overrides: courseOverridesSchema,
};

export const updateSiteContent = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) => {
    const parsed = z.object({ key: z.enum(["settings", "testimonials", "faqs", "course_overrides"]), value: z.unknown() }).parse(data);
    return { key: parsed.key, value: contentValueSchemas[parsed.key].parse(parsed.value) };
  })
  .handler(async ({ context, data }) => {
    const { data: isAdmin } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (!isAdmin) throw new Error("Administrator access required");
    const { error } = await context.supabase.from("site_content").update({ value: data.value, updated_at: new Date().toISOString() }).eq("key", data.key);
    if (error) throw new Error("Could not update website content");
    return { ok: true, key: data.key as SiteContentKey };
  });

export const getAdminEnquiryExport = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: isAdmin } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (!isAdmin) throw new Error("Administrator access required");
    const rows = [];
    const pageSize = 250;
    for (let from = 0; from < 10000; from += pageSize) {
      const { data, error } = await context.supabase.from("course_enquiries").select("*").order("created_at", { ascending: false }).order("id", { ascending: false }).range(from, from + pageSize - 1);
      if (error) throw new Error("Could not prepare the enquiry export");
      rows.push(...(data ?? []));
      if (!data || data.length < pageSize) break;
    }
    return { rows };
  });
