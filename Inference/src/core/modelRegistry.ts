import { th } from 'zod/locales';
import {ModelConfig} from './model.js'
import { ProviderName } from './type.js';

export class ModelRegistry {
    private models = new Map<string, ModelConfig>();

    register(model: ModelConfig): void {
        const key = `${model.provider}:${model.id}`;

        if(this.models.has(key)) {
            throw new Error(`Model already registered: ${key}`);
        }

        this.models.set(key,model);
    }

    get(provider: ProviderName, modelId: string): ModelConfig {
        const key = `${provider}:${modelId}`;

        const model = this.models.get(key);

        if(!model) {
            throw new Error(`Unsupported model: ${key}`);
        }

        return model;
    }
}