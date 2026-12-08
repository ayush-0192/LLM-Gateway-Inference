import { PromptManager } from "../prompt/promptManager.js";
import { PromptRegistry } from "../prompt/promptRegistry.js";
import { PromptRenderer } from "../prompt/promptRender.js";
import { explainConceptPrompt } from "../prompt/templates/explainConcept.js";
import { generalChatPrompt } from "../prompt/templates/generalChat.js";

export function createPromptManager(): PromptManager {
    const registry = new PromptRegistry();

    registry.register(generalChatPrompt);
    registry.register(explainConceptPrompt);

    const renderer = new PromptRenderer();

    return new PromptManager(registry,renderer);
}