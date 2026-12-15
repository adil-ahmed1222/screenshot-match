import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("@tanstack/react-router", () => ({
  createFileRoute: () => (options: unknown) => options,
}));

import { Route } from "@/routes/api/chat";

// The route factory is replaced above so these tests exercise the raw handler.
const route = Route as unknown as {
  server: { handlers: { POST: (input: { request: Request }) => Promise<Response> } };
};
const send = () => route.server.handlers.POST({ request: new Request("http://localhost/api/chat", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ messages: [{ role: "user", content: "Which programme is best for beginners?" }] }),
}) });

afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); vi.restoreAllMocks(); });

describe("assistant availability", () => {
  it("keeps missing credentials inside chat rather than returning a preview failure", async () => {
    vi.stubEnv("GROQ_API_KEY", "");
    const response = await send();
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({ available: false, reply: expect.stringContaining("WhatsApp") });
  });

  it("keeps a provider rejection inside chat rather than returning HTTP 503", async () => {
    vi.stubEnv("GROQ_API_KEY", "test-only");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("{}", { status: 404 })));
    vi.spyOn(console, "error").mockImplementation(() => {});
    const response = await send();
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({ available: false, reply: expect.stringContaining("WhatsApp") });
  });

  it("returns the provider reply when generation succeeds", async () => {
    vi.stubEnv("GROQ_API_KEY", "test-only");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({ choices: [{ message: { content: "Explore Data Analytics." } }] })));
    const response = await send();
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ reply: "Explore Data Analytics." });
  });
});