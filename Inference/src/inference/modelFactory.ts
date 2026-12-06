import { ModelRegistry } from "../core/modelRegistry.js";

export function createModelFactory(): ModelRegistry {
  const registry = new ModelRegistry();

  // dummy model registry
  registry.register({
    id: "gemini-3.5-flash-lite",
    provider: "gemini",
    capabilities: {
      streaming: true,
      structuredOutput: true
    },
    maxInputTokens: 1000000,
    maxOutputTokens: 8192
  });

  registry.register({
    id: "gpt-4.1",
    provider: "openai",
    capabilities: {
      streaming: true,
      structuredOutput: true
    },
    maxInputTokens: 1047576,
    maxOutputTokens: 32768
  });

  return registry;
}