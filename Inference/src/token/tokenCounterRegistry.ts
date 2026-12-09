import { ProviderName } from "../core/type.js";
import type { TokenCounter } from "./tokenCounter.js";

export class TokenCounterRegistry {
    private counters = new Map<ProviderName,TokenCounter>();

    register(provider: ProviderName, counter: TokenCounter): void {
        
        if(this.counters.has(provider)) {
            throw new Error(`Token counter already registered for ${provider}`);
        }

        this.counters.set(provider,counter);
    }

    get(provider: ProviderName): TokenCounter {
        const counter = this.counters.get(provider);

        if(!counter) {
            throw new Error( `Token counter not registered for ${provider}`);
        }

        return counter;
    }
}