import type { ILogger } from "#application/ports/services/ILogger.js";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

export const createBookingModel = () =>
  new ChatGoogleGenerativeAI({
    model: "gemini-3.5-flash-lite",
    temperature: 0,
  });

export async function saftStructuredCall<T>(
  fn: () => Promise<T>,
  context: string,
  logger: ILogger
): Promise<{ ok: true; data: T } | { ok: false; error: string }> {
  try {
    const data = await fn();
    return { ok: true, data };
  } catch (err) {
    logger.error(`[llm]: structured call failed in ${context}`, err);
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Unknonw LLM Error",
    };
  }
}
