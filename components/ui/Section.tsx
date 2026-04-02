import * as React from "react";
import { cn } from "@/lib/utils";

/** Vertical rhythm: py-24, full-width band */
export function Section({
  className,
  children,
  ...props
}: React.ComponentProps<"section">) {
  return (
    <section
      className={cn("relative py-24", className)}
      {...props}
    >
      {children}
    </section>
  );
}

/** Content width: max-w-7xl mx-auto px-8 */
export function SectionShell({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto max-w-7xl px-8", className)}
      {...props}
    >
      {children}
    </div>
  );
}

/** Section title: text-2xl font-semibold */
export function SectionTitle({
  className,
  as: Comp = "h2",
  children,
  ...props
}: React.ComponentProps<"h2"> & { as?: "h2" | "h3" }) {
  return (
    <Comp
      className={cn(
        "font-heading text-2xl font-semibold tracking-tight text-neutral-100",
        className
      )}
      {...props}
    >
      {children}
    </Comp>
  );
}

/** Body under title: text-gray-400 */
export function SectionDescription({
  className,
  children,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      className={cn("mt-3 max-w-3xl text-base text-gray-400", className)}
      {...props}
    >
      {children}
    </p>
  );
}

/** Micro label above title */
export function SectionEyebrow({
  className,
  children,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      className={cn(
        "text-xs font-semibold uppercase tracking-wide text-gray-500",
        className
      )}
      {...props}
    >
      {children}
    </p>
  );
}

export function SectionHeader({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 md:flex-row md:items-end md:justify-between",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/** Card grids: gap-6 */
export function CardGrid({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div className={cn("grid gap-6", className)} {...props}>
      {children}
    </div>
  );
}
