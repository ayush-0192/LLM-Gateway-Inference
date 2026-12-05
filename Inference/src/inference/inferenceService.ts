import { ProviderRegistry } from "../core/providerRegistery.js";
import { InferenceRequest, InferenceResponse } from "../core/type.js";

export class InferenceService {
    constructor(private readonly registry: ProviderRegistry){}

    async generate(request: InferenceRequest): Promise<InferenceResponse> {
        const provider  =  this.registry.get(request.provider);

        return provider.generate(request);
    }
    
}