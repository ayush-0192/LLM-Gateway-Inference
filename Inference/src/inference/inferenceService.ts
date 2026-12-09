import { ModelRegistry } from "../core/modelRegistry.js";
import { ModelRequestValidator } from "../core/modelRequestValidator.js";
import { ProviderRegistry } from "../core/providerRegistery.js";
import { InferenceRequest, InferenceResponse } from "../core/type.js";
import { PromptManager } from "../prompt/promptManager.js";
import { TokenCounterRegistry } from "../token/tokenCounterRegistry.js";

export class InferenceService {
    private readonly vlaidator = new ModelRequestValidator();
    constructor(
        private readonly providers: ProviderRegistry,
        private readonly models: ModelRegistry,
        private readonly promptManager: PromptManager,
        private readonly tokenCounterRegistry: TokenCounterRegistry
    ){}

    async generate(request: InferenceRequest): Promise<InferenceResponse> {

        const model = this.models.get(request.provider, request.model);

        this.vlaidator.vlidate(request, model);

        const provider  =  this.providers.get(request.provider);

        // render prompt
        const renderedPrompt = this.promptManager.render(request.prompt ?? {name:"general-chat"});

        const providerRequest = {
            ...request,
            message: [
                {
                    role: "system" as const,
                    content: renderedPrompt.content
                },
                ...request.message
            ]
        };

        const tokenCounter = this.tokenCounterRegistry.get(request.provider);

        const InputTokens = await tokenCounter.countTokens({
            provider: request.provider,
            model: request.model,
            message: providerRequest.message
        });

        console.log(InputTokens);

        return provider.generate(providerRequest);
    }
    
}