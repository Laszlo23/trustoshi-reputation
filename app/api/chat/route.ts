import { streamText, convertToModelMessages, type UIMessage } from "ai";
import { TRUSTOSHI_ASSISTANT_SYSTEM } from "@/lib/ai/prompts";
import { trustoshiAnthropicModel } from "@/lib/ai/model";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return Response.json({ error: "ANTHROPIC_API_KEY is not configured" }, { status: 503 });
  }

  let body: { messages?: UIMessage[] };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const messages = body.messages;
  if (!messages || !Array.isArray(messages)) {
    return Response.json({ error: "Missing messages" }, { status: 400 });
  }

  try {
    const modelMessages = await convertToModelMessages(messages);
    const result = streamText({
      model: trustoshiAnthropicModel(),
      system: TRUSTOSHI_ASSISTANT_SYSTEM,
      messages: modelMessages,
    });
    return result.toUIMessageStreamResponse();
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Chat failed";
    return Response.json({ error: msg }, { status: 500 });
  }
}
