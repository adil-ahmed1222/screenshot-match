import { useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, LoaderCircle, MessageCircle, Send, Sparkles, X } from "lucide-react";
import { whatsappUrl } from "@/lib/nexora";

type ChatMessage = { id: number; role: "user" | "assistant"; content: string };

const welcome = "Hey! Welcome to Nexora Institute. I'm your AI assistant. Looking for the right AI or technology course? I can help you explore our programmes.";
const quickQuestions = ["Which course is best for beginners?", "Tell me about AI Agents.", "What is Data Science?", "I want course counselling."];

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const nextId = useRef(1);
  const [messages, setMessages] = useState<ChatMessage[]>([{ id: 0, role: "assistant", content: welcome }]);

  async function sendMessage(text: string) {
    const content = text.trim();
    if (!content || pending) return;
    const userMessage: ChatMessage = { id: nextId.current++, role: "user", content };
    const history = [...messages, userMessage].slice(-12).map(({ role, content: message }) => ({ role, content: message }));
    setMessages((current) => [...current, userMessage]);
    setInput("");
    setPending(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });
      const data = await response.json() as { reply?: string };
      const reply = data.reply ?? "I’m having trouble connecting right now. Please use WhatsApp to speak with the Nexora team.";
      setMessages((current) => [...current, { id: nextId.current++, role: "assistant", content: reply }]);
    } catch {
      setMessages((current) => [...current, { id: nextId.current++, role: "assistant", content: "I’m having trouble connecting right now. Please use WhatsApp to speak with the Nexora team." }]);
    } finally {
      setPending(false);
    }
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    void sendMessage(input);
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.section initial={{ opacity: 0, y: 16, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.98 }} role="dialog" aria-label="Nexora AI Assistant" className="glass-panel mb-4 flex h-[min(620px,calc(100vh-8rem))] w-[min(380px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-3xl bg-popover/95">
            <header className="flex items-center justify-between border-b border-border px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-primary/15 text-cyan"><Sparkles className="size-5" /></span>
                <div><h2 className="text-sm font-semibold">NEXORA AI ASSISTANT</h2><p className="mt-0.5 flex items-center gap-1.5 text-[0.65rem] text-muted-foreground"><span className="size-1.5 rounded-full bg-whatsapp" />Programme guide</p></div>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close AI assistant" className="flex size-9 items-center justify-center rounded-full hover:bg-accent"><X className="size-4" /></button>
            </header>
            <div className="flex-1 space-y-4 overflow-y-auto p-4" aria-live="polite">
              {messages.map((message) => (
                <div key={message.id} className={message.role === "user" ? "ml-8 rounded-2xl rounded-br-sm bg-primary px-4 py-3 text-sm leading-6 text-primary-foreground" : "mr-5 rounded-2xl rounded-bl-sm border border-border bg-secondary/70 px-4 py-3 text-sm leading-6 text-secondary-foreground"}>{message.content}</div>
              ))}
              {messages.length === 1 && <div className="flex flex-wrap gap-2">{quickQuestions.map((question) => <button key={question} type="button" onClick={() => void sendMessage(question)} className="rounded-full border border-primary/30 bg-primary/5 px-3 py-2 text-left text-xs text-cyan hover:bg-primary/15">{question}</button>)}</div>}
              {pending && <div className="mr-5 flex items-center gap-2 rounded-2xl border border-border bg-secondary/70 px-4 py-3 text-xs text-muted-foreground"><LoaderCircle className="size-3.5 animate-spin" /> Thinking through your question…</div>}
            </div>
            <div className="border-t border-border p-3">
              <form onSubmit={handleSubmit} className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
                <label className="sr-only" htmlFor="nexora-chat-input">Ask about Nexora programmes</label>
                <input id="nexora-chat-input" value={input} onChange={(event) => setInput(event.target.value)} maxLength={2000} placeholder="Ask about a programme…" className="form-field min-w-0 rounded-full px-4 py-2.5 text-sm" />
                <button type="submit" disabled={pending || !input.trim()} aria-label="Send message" className="flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground disabled:opacity-40"><Send className="size-4" /></button>
              </form>
              <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="mt-2 flex items-center justify-center gap-1.5 py-1 text-[0.65rem] text-muted-foreground hover:text-whatsapp"><MessageCircle className="size-3" /> Continue on WhatsApp</a>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
      <button type="button" onClick={() => setOpen((value) => !value)} aria-label={open ? "Close Nexora AI Assistant" : "Open Nexora AI Assistant"} className="relative flex size-14 items-center justify-center rounded-full border border-primary/50 bg-primary text-primary-foreground shadow-[0_0_35px_color-mix(in_oklab,var(--primary)_35%,transparent)] transition-transform hover:-translate-y-1">
        {open ? <X className="size-5" /> : <Bot className="size-6" />}
        {!open && <span className="absolute -right-0.5 -top-0.5 size-3 rounded-full border-2 border-background bg-cyan" />}
      </button>
    </div>
  );
}
