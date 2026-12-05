import { ProviderRegistry } from "../core/providerRegistery.js";
import { GeminiProvider } from "../providers/geminiProvider.js";

export function createProviderFactory(): ProviderRegistry {
    const registry = new ProviderRegistry();

    registry.register("gemini",new GeminiProvider());

    return registry;
}