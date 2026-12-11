import { TokenizerModelRegistry } from "./tokenizerModelRegistry.js";

export function createTokenCounterRegistry(): TokenizerModelRegistry {
    const registry = new TokenizerModelRegistry();

    registry.register("gpt-4o", {
        encoding: "o200k_base"
    });

    registry.register("gpt-4o-mini", {
        encoding: "o200k_base"
    });

    registry.register("gpt-4-turbo", {
        encoding: "cl100k_base"
    });

    return registry;
}