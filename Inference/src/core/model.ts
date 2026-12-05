import { ProviderName } from "./type.js";

export interface ModelConfig {
    id: string;
    provider: ProviderName;
    capabilities: {
        streaming: boolean;
        structuredOutput: boolean;
    };
    maxInputTokens: number;
    maxOutputTokens: number;
}