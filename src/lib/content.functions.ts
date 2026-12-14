import { createServerFn } from "@tanstack/react-start";
import { defaultSiteContent, siteContentSchema, type SiteContent } from "./content";
import { enquiryInputSchema, type EnquiryInput } from "./enquiry";

export const getSiteContent = createServerFn({ method: "GET" }).handler(async (): Promise<SiteContent> => {
  try {
    const { createPublicServerClient } = await import("./nexora.server");
    const { data, error } = await createPublicServerClient().from("site_content").select("key, value");
    if (error) throw error;
    const stored = Object.fromEntries((data ?? []).map((row) => [row.key, row.value]));
    return siteContentSchema.parse({ ...defaultSiteContent, ...stored });
  } catch {
    return defaultSiteContent;
  }
});

export const submitCourseEnquiry = createServerFn({ method: "POST" })
  .inputValidator((data) => enquiryInputSchema.parse(data))
  .handler(async ({ data }): Promise<{ ok: boolean; id?: string; error?: string }> => {
    const { createPublicServerClient } = await import("./nexora.server");
    const payload: EnquiryInput = data;
    const { data: inserted, error } = await createPublicServerClient()
      .from("course_enquiries")
      .insert({ ...payload, status: "New" })
      .select("id")
      .single();

    if (error) {
      console.error("Enquiry could not be saved", error.code);
      return { ok: false, error: "We could not save your enquiry. Please try again or continue on WhatsApp." };
    }
    return { ok: true, id: inserted.id };
  });
