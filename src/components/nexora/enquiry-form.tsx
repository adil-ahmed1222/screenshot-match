import { useRef, useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, LoaderCircle, MessageCircle, Send } from "lucide-react";
import { toast } from "sonner";
import { courses } from "@/data/courses";
import { submitCourseEnquiry } from "@/lib/content.functions";
import { enquiryInputSchema, type EnquiryInput } from "@/lib/enquiry";
import { whatsappUrl } from "@/lib/nexora";

export function EnquiryForm({ defaultCourse, compact = false }: { defaultCourse?: string; compact?: boolean }) {
  const formRef = useRef<HTMLFormElement>(null);
  const submit = useServerFn(submitCourseEnquiry);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedCourse, setSubmittedCourse] = useState<string | null>(null);
  const mutation = useMutation({
    mutationFn: (values: EnquiryInput) => submit({ data: values }),
    onSuccess: (result, values) => {
      if (!result.ok) {
        toast.error(result.error ?? "Your enquiry could not be saved.");
        return;
      }
      formRef.current?.reset();
      setSubmittedCourse(values.course);
      toast.success("Your enquiry has been received.");
    },
    onError: () => toast.error("Something went wrong. Please try WhatsApp instead."),
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrors({});
    const raw = Object.fromEntries(new FormData(event.currentTarget).entries());
    const parsed = enquiryInputSchema.safeParse(raw);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const field = String(issue.path[0] ?? "form");
        if (!nextErrors[field]) nextErrors[field] = issue.message;
      }
      setErrors(nextErrors);
      return;
    }
    mutation.mutate(parsed.data);
  }

  if (submittedCourse) {
    return (
      <div className="glass-panel flex min-h-[420px] flex-col items-center justify-center rounded-3xl p-8 text-center">
        <span className="flex size-16 items-center justify-center rounded-full bg-whatsapp/10 text-whatsapp"><CheckCircle2 className="size-8" /></span>
        <h3 className="mt-6 text-2xl font-semibold">Your journey starts here.</h3>
        <p className="mt-3 max-w-sm text-sm leading-6 text-muted-foreground">Your enquiry for {submittedCourse} has been saved. For an immediate follow-up, continue the conversation on WhatsApp.</p>
        <a href={whatsappUrl(submittedCourse)} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 rounded-full bg-whatsapp px-5 py-3 text-sm font-semibold text-primary-foreground"><MessageCircle className="size-4" /> Continue on WhatsApp</a>
        <button type="button" onClick={() => setSubmittedCourse(null)} className="mt-5 text-xs text-muted-foreground underline underline-offset-4">Send another enquiry</button>
      </div>
    );
  }

  const fieldError = (name: string) => errors[name] ? <p className="mt-1.5 text-xs text-destructive">{errors[name]}</p> : null;

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="glass-panel rounded-3xl p-5 sm:p-7">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-xs font-medium text-secondary-foreground">Full Name
          <input name="full_name" autoComplete="name" className="form-field mt-2" placeholder="Your full name" aria-invalid={Boolean(errors["full_name"])} />{fieldError("full_name")}
        </label>
        <label className="text-xs font-medium text-secondary-foreground">Email Address
          <input name="email" type="email" autoComplete="email" className="form-field mt-2" placeholder="you@example.com" aria-invalid={Boolean(errors["email"])} />{fieldError("email")}
        </label>
        <label className="text-xs font-medium text-secondary-foreground">Mobile Number
          <input name="phone" type="tel" autoComplete="tel" className="form-field mt-2" placeholder="+91 98765 43210" aria-invalid={Boolean(errors["phone"])} />{fieldError("phone")}
        </label>
        <label className="text-xs font-medium text-secondary-foreground">Interested Course
          <select name="course" defaultValue={defaultCourse ?? ""} className="form-field mt-2" aria-invalid={Boolean(errors["course"])}>
            <option value="" disabled>Select a programme</option>
            {courses.map((course) => <option key={course.slug} value={course.title}>{course.title}</option>)}
            <option value="Not sure — help me choose">Not sure — help me choose</option>
          </select>{fieldError("course")}
        </label>
        <label className="text-xs font-medium text-secondary-foreground sm:col-span-2">Education / Qualification
          <input name="qualification" autoComplete="organization-title" className="form-field mt-2" placeholder="Your current qualification or professional background" aria-invalid={Boolean(errors["qualification"])} />{fieldError("qualification")}
        </label>
        <label className="text-xs font-medium text-secondary-foreground sm:col-span-2">Message <span className="font-normal text-muted-foreground">(optional)</span>
          <textarea name="message" rows={compact ? 3 : 4} className="form-field mt-2 resize-none" placeholder="Tell us what you would like to learn or achieve" aria-invalid={Boolean(errors["message"])} />{fieldError("message")}
        </label>
      </div>
      <button type="submit" disabled={mutation.isPending} className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-opacity disabled:opacity-60">
        {mutation.isPending ? <LoaderCircle className="size-4 animate-spin" /> : <Send className="size-4" />}
        {mutation.isPending ? "Saving your enquiry…" : "Request Free Counselling"}
      </button>
      <p className="mt-4 text-center text-[0.68rem] leading-5 text-muted-foreground">By submitting, you ask Nexora Institute to contact you about its programmes. Your details are not publicly visible.</p>
    </form>
  );
}
