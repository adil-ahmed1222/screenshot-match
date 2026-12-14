import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/nexora/legal-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () => pageHead("Privacy Policy | Nexora Institute", "Learn how Nexora Institute collects, uses and protects enquiry and account information."),
  component: () => <LegalPage type="privacy" />,
});
