import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";

export function RouteError({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  console.error(error);
  return <div className="section-shell flex min-h-screen flex-col items-center justify-center text-center"><h1 className="text-3xl font-semibold">This page didn’t load</h1><p className="mt-3 text-sm text-muted-foreground">Please try again, or return to the homepage.</p><div className="mt-6 flex gap-3"><button type="button" onClick={() => { void router.invalidate(); reset(); }} className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">Try again</button><Link to="/" className="rounded-full border border-border px-5 py-3 text-sm">Go home</Link></div></div>;
}

export function RouteNotFound() {
  return <div className="section-shell flex min-h-screen flex-col items-center justify-center text-center"><p className="text-xs tracking-[0.24em] text-cyan">404 · LOST IN THE NETWORK</p><h1 className="mt-4 text-4xl font-semibold">This page doesn’t exist.</h1><Link to="/" className="mt-7 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground">Return home</Link></div>;
}
