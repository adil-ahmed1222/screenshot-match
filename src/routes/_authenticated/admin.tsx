import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { AdminDashboard } from "@/components/nexora/admin-dashboard";
import { pageHead } from "@/lib/seo";

const adminSearchSchema = z.object({
  tab: z.string().default("enquiries").catch("enquiries"),
  q: z.string().default("").catch(""),
  course: z.string().default("").catch(""),
  status: z.string().default("").catch(""),
});

export const Route = createFileRoute("/_authenticated/admin")({
  validateSearch: adminSearchSchema,
  head: () => ({
    ...pageHead("Admin Dashboard | Nexora Institute", "Protected Nexora Institute administration."),
    meta: [...pageHead("Admin Dashboard | Nexora Institute", "Protected Nexora Institute administration.").meta, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: AdminDashboard,
});
