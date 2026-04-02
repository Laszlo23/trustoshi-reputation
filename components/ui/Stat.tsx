import * as React from "react";
import { cn } from "@/lib/utils";

export function Stat({
  label,
  value,
  hint,
  className,
}: {
  label: string;
  value: React.ReactNode;
  hint?: string;
  className?: string;
}) {
  return (
    <div className={cn("space-y-1", className)}>
      <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
        {label}
      </p>
      <p className="font-heading text-2xl font-semibold tracking-tight text-neutral-100">
        {value}
      </p>
      {hint ? <p className="text-sm text-gray-400">{hint}</p> : null}
    </div>
  );
}
