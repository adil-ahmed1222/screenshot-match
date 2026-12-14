import { z } from "zod";

export const enquiryStatuses = ["New", "Contacted", "Interested", "Enrolled", "Closed"] as const;

export const enquiryInputSchema = z.object({
  full_name: z.string().trim().min(2, "Enter your full name").max(120),
  email: z.string().trim().email("Enter a valid email address").max(254),
  phone: z.string().trim().regex(/^[+0-9][0-9\s-]{6,23}$/, "Enter a valid phone number"),
  course: z.string().trim().min(2, "Choose a programme").max(160),
  qualification: z.string().trim().min(2, "Enter your education or qualification").max(160),
  message: z.string().trim().max(2000).default(""),
});

export type EnquiryInput = z.infer<typeof enquiryInputSchema>;
