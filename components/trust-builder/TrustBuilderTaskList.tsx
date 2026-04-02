"use client";

import type { TrustBuilderDailyTask } from "@/lib/trust-builder/types";
import { cn } from "@/lib/utils";
import { TrustBuilderHintButton } from "@/components/trust-builder/TrustBuilderHintButton";

export function TrustBuilderTaskList({
  tasks,
  showHints = false,
}: {
  tasks: TrustBuilderDailyTask[];
  showHints?: boolean;
}) {
  return (
    <ul className="space-y-3">
      {tasks.map((task) => (
        <li
          key={task.id}
          className="flex flex-col gap-2 rounded-lg border border-neutral-800/60 bg-neutral-900/40 px-3 py-2.5 sm:flex-row sm:items-start sm:justify-between"
        >
          <span className="flex min-w-0 items-start gap-3">
            <span
              className={cn(
                "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded border text-[10px] font-bold",
                task.done
                  ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-300"
                  : "border-neutral-600 text-neutral-500"
              )}
              aria-hidden
            >
              {task.done ? "✓" : ""}
            </span>
            <span
              className={cn(
                "text-sm",
                task.done ? "text-neutral-300 line-through opacity-80" : "text-neutral-200"
              )}
            >
              {task.label}
            </span>
          </span>
          <span className="flex shrink-0 items-center gap-2 sm:flex-col sm:items-end">
            <span className="font-mono text-xs text-bitcoin">+{task.rep} rep</span>
            {showHints && !task.done ? (
              <TrustBuilderHintButton taskId={task.id} taskTitle={task.label} />
            ) : null}
          </span>
        </li>
      ))}
    </ul>
  );
}
