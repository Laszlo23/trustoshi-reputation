import { generateText } from "ai";
import { TRUST_BUILDER_HINT_SYSTEM } from "@/lib/ai/prompts";
import { trustoshiAnthropicModel } from "@/lib/ai/model";
import { TRUST_BUILDER_DAILY_TASKS } from "@/lib/trust-builder/daily-tasks";

export const runtime = "nodejs";
export const maxDuration = 30;

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return Response.json({ error: "ANTHROPIC_API_KEY is not configured" }, { status: 503 });
  }

  let body: { taskId?: string; taskTitle?: string; userAttempt?: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const taskId = typeof body.taskId === "string" ? body.taskId.trim() : "";
  const taskTitle = typeof body.taskTitle === "string" ? body.taskTitle.trim() : "";
  const userAttempt = typeof body.userAttempt === "string" ? body.userAttempt.trim() : "";

  if (!taskId && !taskTitle) {
    return Response.json({ error: "taskId or taskTitle required" }, { status: 400 });
  }

  const known = TRUST_BUILDER_DAILY_TASKS.find((t) => t.id === taskId);
  const title = taskTitle || known?.label || taskId;

  const userPrompt = [
    `Task id: ${taskId || "unknown"}`,
    `Task title: ${title}`,
    userAttempt ? `User note (optional): ${userAttempt}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    const { text } = await generateText({
      model: trustoshiAnthropicModel(),
      system: TRUST_BUILDER_HINT_SYSTEM,
      prompt: userPrompt,
      maxOutputTokens: 320,
    });
    return Response.json({ hint: text.trim() || "Try breaking the task into one verifiable step." });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Hint failed";
    return Response.json({ error: msg }, { status: 500 });
  }
}
