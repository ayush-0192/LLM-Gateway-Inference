import { ModelRegistry } from "../core/modelRegistry.js";
import { ModelRequestValidator } from "../core/modelRequestValidator.js";
import { ProviderRegistry } from "../core/providerRegistery.js";
import { InferenceRequest, InferenceResponse } from "../core/type.js";

export class InferenceService {
    private readonly vlaidator = new ModelRequestValidator();
    constructor(
        private readonly providers: ProviderRegistry,
        private readonly models: ModelRegistry
    ){}

    async generate(request: InferenceRequest): Promise<InferenceResponse> {

        const model = this.models.get(request.provider, request.model);

        this.vlaidator.vlidate(request, model);

        const provider  =  this.providers.get(request.provider);

        return provider.generate(request);
    }
    
}