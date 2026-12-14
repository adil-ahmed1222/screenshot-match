import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { courses } from "@/data/courses";
import { whatsappUrl } from "@/lib/nexora";

const chatSchema = z.object({
  messages: z.array(z.object({
    role: z.enum(["user", "assistant"]),
    content: z.string().trim().min(1).max(2000),
  })).min(1).max(12),
});

const fallback = "I’m unavailable at the moment. You can still explore all seven programmes on the website or contact Nexora directly on WhatsApp at +91 8688623578.";

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const origin = request.headers.get("origin");
        if (origin && new URL(origin).host !== new URL(request.url).host) {
          return Response.json({ reply: fallback }, { status: 403 });
        }
        let input: z.infer<typeof chatSchema>;
        try {
          input = chatSchema.parse(await request.json());
        } catch {
          return Response.json({ reply: "Please send a shorter, valid question." }, { status: 400 });
        }
        const apiKey = process.env["GROQ_API_KEY"];
        if (!apiKey) return Response.json({ reply: fallback }, { status: 503 });

        const programmeGuide = courses.map((course) => `${course.title}: ${course.description} Topics: ${course.topics.join(", ")}`).join("\n");
        const system = `You are NEXORA AI ASSISTANT, the helpful programme guide for Nexora Institute. Answer clearly and concisely. Use only this programme guide:\n${programmeGuide}\nExplain course differences and recommend programmes based on visitor interests. Beginners may consider Data Analytics, Business Analyst or AI Integration depending on goals. Never invent fees, durations, schedules, certifications, placement guarantees, eligibility, partnerships, statistics or student outcomes. For those details or counselling, direct the visitor to WhatsApp: ${whatsappUrl()} and phone +91 8688623578. Ask for a name or contact information only when relevant to a counselling request, and never request sensitive information.`;

        try {
          const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
            body: JSON.stringify({
              model: "llama-3.3-70b-versatile",
              temperature: 0.25,
              max_tokens: 650,
              messages: [{ role: "system", content: system }, ...input.messages],
            }),
          });
          if (!response.ok) {
            console.error("Groq request failed", response.status);
            return Response.json({ reply: fallback }, { status: 503 });
          }
          const result = await response.json() as { choices?: { message?: { content?: string } }[] };
          const reply = result.choices?.[0]?.message?.content?.trim();
          return Response.json({ reply: reply || fallback });
        } catch {
          return Response.json({ reply: fallback }, { status: 503 });
        }
      },
    },
  },
});
