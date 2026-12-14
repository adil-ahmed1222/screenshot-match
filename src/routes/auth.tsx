import { useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, LoaderCircle, LockKeyhole } from "lucide-react";
import { NexoraLogo } from "@/components/nexora/logo";
import { supabase } from "@/integrations/supabase/client";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/auth")({
  head: () => ({
    ...pageHead("Administrator Sign In | Nexora Institute", "Secure administrator access for Nexora Institute."),
    meta: [...pageHead("Administrator Sign In | Nexora Institute", "Secure administrator access for Nexora Institute.").meta, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "register">("signin");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    setMessage(null);
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");
    if (password.length < 8) {
      setError("Use a password of at least 8 characters.");
      setBusy(false);
      return;
    }
    if (mode === "signin") {
      const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
      if (signInError) setError("The email or password is not correct, or the account is not confirmed yet.");
      else await navigate({ to: "/admin" });
    } else {
      const { error: signUpError } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/auth` } });
      if (signUpError) setError("This account could not be created. Try a different email or contact the site owner.");
      else setMessage("Check your inbox to confirm your email. Your account will also need administrator activation before it can view private data.");
    }
    setBusy(false);
  }

  return <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-16"><div className="grid-surface absolute inset-0 opacity-40" /><div className="absolute left-1/2 top-1/3 size-96 -translate-x-1/2 rounded-full bg-primary/15 blur-[120px]" /><div className="relative w-full max-w-md"><NexoraLogo /><div className="glass-panel mt-8 rounded-3xl p-7 sm:p-9"><span className="flex size-12 items-center justify-center rounded-2xl bg-primary/15 text-cyan"><LockKeyhole className="size-5" /></span><h1 className="mt-6 text-3xl font-semibold tracking-tight">{mode === "signin" ? "Administrator access" : "Create an account"}</h1><p className="mt-3 text-sm leading-6 text-muted-foreground">{mode === "signin" ? "Sign in to manage enquiries and website content." : "Registration does not grant administrator access. The site owner must activate your role separately."}</p><form onSubmit={handleSubmit} className="mt-7 space-y-5"><label className="block text-xs font-medium">Email address<input type="email" name="email" required autoComplete="email" className="form-field mt-2" placeholder="admin@example.com" /></label><label className="block text-xs font-medium">Password<input type="password" name="password" required minLength={8} autoComplete={mode === "signin" ? "current-password" : "new-password"} className="form-field mt-2" placeholder="At least 8 characters" /></label>{error && <p role="alert" className="rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-xs leading-5 text-destructive">{error}</p>}{message && <p role="status" className="rounded-xl border border-whatsapp/40 bg-whatsapp/10 p-3 text-xs leading-5 text-foreground">{message}</p>}<button type="submit" disabled={busy} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-primary-foreground disabled:opacity-60">{busy && <LoaderCircle className="size-4 animate-spin" />}{mode === "signin" ? "Sign in securely" : "Create account"}<ArrowRight className="size-4" /></button></form><button type="button" onClick={() => { setMode(mode === "signin" ? "register" : "signin"); setError(null); setMessage(null); }} className="mt-6 w-full text-center text-xs text-cyan">{mode === "signin" ? "Need an account? Register first" : "Already registered? Sign in"}</button></div><Link to="/" className="mt-6 inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground"><ArrowLeft className="size-3.5" /> Back to the public website</Link></div></main>;
}
