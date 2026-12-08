import { PromptRegistry } from "./promptRegistry.js";
import { PromptRenderer } from "./promptRender.js";
import { PropmtOptions, RenderedPrompt } from "./type.js";

export class PromptManager {
    constructor(
        private readonly registry: PromptRegistry,
        private readonly renderer: PromptRenderer,
    ){}

    render(options: PropmtOptions): RenderedPrompt {
        const prompt = this.registry.get(options.name, options.versions);

        return this.renderer.render(prompt, options.variables ?? {});
    }
}