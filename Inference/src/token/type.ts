import { Message, ProviderName } from "../core/type.js";

export interface TokenCountRequest {
    provider: ProviderName;
    model: string;
    message: Message[];
}

export interface TokenUsage {
    inputToken: string;
    outputToken: string;
    totalTokens: string;
}


export interface TokenBudget {
    contextWindow: number;
    inputBudget: number;
    outputBudget: number;
    reservedToken: number;
}