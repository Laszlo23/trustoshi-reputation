export default function Loading() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center px-4">
      <div className="flex flex-col items-center gap-3">
        <div className="size-10 animate-spin rounded-full border-2 border-bitcoin border-t-transparent" />
        <p className="text-sm text-muted-foreground">Loading Trustoshi…</p>
      </div>
    </div>
  );
}
