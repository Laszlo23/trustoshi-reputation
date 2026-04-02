"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Lightbulb, Loader2 } from "lucide-react";

export function TrustBuilderHintButton({
  taskId,
  taskTitle,
}: {
  taskId: string;
  taskTitle: string;
}) {
  const [loading, setLoading] = useState(false);
  const [hint, setHint] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  async function onHint() {
    setLoading(true);
    setErr(null);
    try {
      const res = await fetch("/api/trust-builder/hint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ taskId, taskTitle }),
      });
      const data = (await res.json()) as { hint?: string; error?: string };
      if (!res.ok) {
        setErr(data.error ?? "Could not get hint");
        setHint(null);
        return;
      }
      setHint(data.hint ?? "");
    } catch {
      setErr("Network error");
      setHint(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full sm:w-auto sm:min-w-[140px]">
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="h-7 gap-1 text-[11px] text-violet-300 hover:text-violet-200"
        disabled={loading}
        onClick={onHint}
      >
        {loading ? <Loader2 className="size-3.5 animate-spin" aria-hidden /> : <Lightbulb className="size-3.5" aria-hidden />}
        Hint
      </Button>
      {err ? <p className="mt-1 text-[10px] text-amber-400/90">{err}</p> : null}
      {hint ? (
        <p className="mt-2 rounded-md border border-violet-500/20 bg-violet-500/5 p-2 text-[11px] leading-snug text-gray-300">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
