"use client";

import { useRef, useEffect } from "react";
import { useChat } from "@ai-sdk/react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useAssistant } from "@/components/assistant/AssistantContext";
import { Sparkles, Square } from "lucide-react";

function messageText(content: unknown): string {
  if (typeof content === "string") return content;
  if (content && typeof content === "object" && "parts" in content) {
    const parts = (content as { parts?: Array<{ type: string; text?: string }> }).parts;
    if (!Array.isArray(parts)) return "";
    return parts
      .filter((p) => p.type === "text" && typeof p.text === "string")
      .map((p) => p.text as string)
      .join("");
  }
  return "";
}

export function AssistantSheet() {
  const { open, setOpen } = useAssistant();
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const { messages, sendMessage, status, stop, error } = useChat();

  useEffect(() => {
    if (open) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 200);
      return () => window.clearTimeout(t);
    }
  }, [open]);

  const busy = status === "submitted" || status === "streaming";

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="right" className="flex w-full max-w-md flex-col border-[#1e1e25] bg-[#121218] p-0">
        <SheetHeader className="border-b border-[#1e1e25] px-4 py-4 text-left">
          <SheetTitle className="flex items-center gap-2 font-heading text-neutral-100">
            <Sparkles className="size-5 text-bitcoin" aria-hidden />
            Trustoshi Assistant
          </SheetTitle>
          <SheetDescription className="text-left text-gray-500">
            Ask about reputation, tasks, predictions, and how Bitcoin + Base fit together. Not financial advice.
          </SheetDescription>
        </SheetHeader>

        <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4">
          {messages.length === 0 && (
            <p className="text-sm text-gray-500">
              Try: &quot;How do Ordinals tie to my profile?&quot; or &quot;What&apos;s the difference between tasks and Trust
              Builder?&quot;
            </p>
          )}
          {messages.map((m) => (
            <div
              key={m.id}
              className={
                m.role === "user"
                  ? "ml-6 rounded-lg border border-neutral-700 bg-neutral-900/80 px-3 py-2 text-sm text-neutral-200"
                  : "mr-4 rounded-lg border border-bitcoin/20 bg-bitcoin/5 px-3 py-2 text-sm text-gray-200"
              }
            >
              <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wide text-gray-500">
                {m.role === "user" ? "You" : "Assistant"}
              </span>
              <div className="whitespace-pre-wrap">{messageText(m)}</div>
            </div>
          ))}
          {error ? (
            <p className="text-sm text-amber-400/90">
              {error.message.includes("503") || error.message.includes("ANTHROPIC")
                ? "AI is not configured (add ANTHROPIC_API_KEY)."
                : error.message}
            </p>
          ) : null}
        </div>

        <form
          className="border-t border-[#1e1e25] p-4"
          onSubmit={(e) => {
            e.preventDefault();
            const el = inputRef.current;
            const text = el?.value?.trim();
            if (!text || busy) return;
            sendMessage({ text });
            if (el) el.value = "";
          }}
        >
          <textarea
            ref={inputRef}
            rows={2}
            placeholder="Message…"
            disabled={busy}
            className="mb-2 w-full resize-none rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-2 text-sm text-neutral-100 placeholder:text-gray-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bitcoin/40"
          />
          <div className="flex gap-2">
            <Button type="submit" variant="primary" size="sm" className="flex-1" disabled={busy}>
              Send
            </Button>
            <Button
              type="button"
              variant="outlineStrong"
              size="sm"
              disabled={!busy}
              onClick={() => stop()}
              className="gap-1.5"
            >
              <Square className="size-3.5" aria-hidden />
              Stop
            </Button>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
}
