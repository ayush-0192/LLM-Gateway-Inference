import {ProviderName} from './type.js'
import {LLMProvider} from './provider.js'
export class ProviderRegistry {
    private providers = new Map<ProviderName, LLMProvider>();

    register(name: ProviderName, provider: LLMProvider): void {
        this.providers.set(name,provider);
    }

    get(name: ProviderName): LLMProvider {
        const provider = this.providers.get(name);

        if(!provider) {
            throw new Error(`Provider ${name} is not registered`);
        }

        return provider;
    }

}