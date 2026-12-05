import { ModelRegistry } from "../core/modelRegistry.js";
import { ProviderRegistry } from "../core/providerRegistery.js";
import { InferenceRequest, InferenceResponse } from "../core/type.js";

export class InferenceService {
    constructor(
        private readonly providers: ProviderRegistry,
        private readonly models: ModelRegistry
    ){}

    async generate(request: InferenceRequest): Promise<InferenceResponse> {

        this.models.get(request.provider, request.model);
        
        const provider  =  this.providers.get(request.provider);

        return provider.generate(request);
    }
    
}