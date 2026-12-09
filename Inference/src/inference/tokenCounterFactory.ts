import { GoogleGenAI } from "@google/genai";
import { TokenCounterRegistry } from "../token/tokenCounterRegistry.js";
import { GeminiTokenCounter } from "../token/providers/geminiTokenCounter.js";
import { OpenAITokenCounter } from "../token/providers/openAITokenCounter.js";

export function createTokenCounterRegistry(geminiClient: GoogleGenAI): TokenCounterRegistry {
    const registry = new TokenCounterRegistry();

    registry.register("gemini", new GeminiTokenCounter(geminiClient));

    registry.register("openai", new OpenAITokenCounter());

    return registry;

}