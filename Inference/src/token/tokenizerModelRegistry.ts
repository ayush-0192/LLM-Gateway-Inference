export interface TokenizerConfig {
    encoding: "o200k_base" | "cl100k_base";
}

export class TokenizerModelRegistry {
    private models = new Map<string,TokenizerConfig>();

    register(model: string, config: TokenizerConfig): void {
        if(this.models.has(model)) {
            throw new Error(`Tokenizer already registered for ${model}`)
        }

        this.models.set(model,config);
    }

    get(model: string): TokenizerConfig {
        const config = this.models.get(model);

        if(!config) {
             throw new Error(`Tokenizer not supported for model ${model}`);
        }

        return config;
    }
}