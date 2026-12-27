import { chunkText, qwenChat, trimHistory } from "@/lib/qwen";
import { validateAndSanitizeOutput } from "./schemaGuardrails";

interface OrchestratorInput {
  systemInstruction: string;
  formattedHistory?: Array<{ role: string; parts: Array<{ text: string }> }>;
  effectiveUserMessage: string;
  groqApiKey?: string;
  historyForGroq?: Array<{ role: string; content: string }>;
}

function toMessages(input: OrchestratorInput) {
  const history = input.historyForGroq?.length
    ? input.historyForGroq
    : (input.formattedHistory || []).map((message) => ({
        role: message.role === "model" ? "assistant" : message.role,
        content: message.parts?.map((part) => part.text || "").join("") || "",
      }));

  return [
    { role: "system" as const, content: input.systemInstruction },
    ...trimHistory(history, 4, 450),
    { role: "user" as const, content: input.effectiveUserMessage.slice(0, 800) },
  ];
}

export async function* executeStreamingOrchestration(input: OrchestratorInput): AsyncGenerator<string, void, unknown> {
  const text = await qwenChat({
    messages: toMessages(input),
    maxTokens: 200,
    temperature: 0.4,
    json: true,
    timeoutMs: 82_000,
  });
  for await (const chunk of chunkText(text, 80)) {
    yield chunk;
  }
}

/**
 * Cross-API Schema Translation Layer & Protocol Buffers Architecture
 * Replaces direct model generation loops with a single self-hosted Qwen engine.
 */
export async function executeGenerativeOrchestration(input: OrchestratorInput): Promise<string> {
  const rawText = await qwenChat({
    messages: toMessages(input),
    maxTokens: 220,
    temperature: 0.4,
    json: true,
    timeoutMs: 82_000,
  });

  const validatedPayload = validateAndSanitizeOutput(rawText);
  return JSON.stringify(validatedPayload);
}
