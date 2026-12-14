import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/nexora/legal-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () => pageHead("Terms & Conditions | Nexora Institute", "Read the terms for using the Nexora Institute website, course information and enquiry services."),
  component: () => <LegalPage type="terms" />,
});
