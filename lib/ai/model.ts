import { anthropic } from "@ai-sdk/anthropic";

const DEFAULT_MODEL = "claude-sonnet-4-20250514";

export function trustoshiAnthropicModel() {
  const id = process.env.ANTHROPIC_MODEL?.trim() || DEFAULT_MODEL;
  return anthropic(id);
}
