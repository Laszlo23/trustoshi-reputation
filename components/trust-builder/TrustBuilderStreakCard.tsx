"use client";

export function TrustBuilderStreakCard({
  streakDays = 7,
  multiplier = "1.6×",
}: {
  streakDays?: number;
  multiplier?: string;
}) {
  return (
    <div className="grid gap-3 rounded-xl border border-neutral-800 bg-neutral-900/50 p-4">
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-500">Daily streak</span>
        <span className="font-mono font-semibold text-orange-300">{streakDays} days</span>
      </div>
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-500">Trust multiplier</span>
        <span className="font-mono font-semibold text-bitcoin">{multiplier}</span>
      </div>
    </div>
  );
}
