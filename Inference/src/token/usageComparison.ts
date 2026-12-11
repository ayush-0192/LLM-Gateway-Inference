import { TokenCountResult, TokenUsage } from "./type.js";

export interface TokenUsageComparison {
    provider: string;
    model: string;

    estimatedInputTokens: number;
    actualInputTokens: number;

    difference: number;
    differencePercentage: number | null;

    estimationSource: TokenCountResult["source"];
    isApproximate: boolean;
}

export function compareTokenUsage(estimate: TokenCountResult, actual: TokenUsage): TokenUsageComparison {
    const difference = estimate.inputToken - actual.inputToken;

    const differencePercentage = actual.inputToken === 0 ? null : (difference/actual.inputToken)*100;

    return {
        provider: estimate.provider,
        model: estimate.model,

        estimatedInputTokens: estimate.inputToken,
        actualInputTokens: actual.inputToken,

        difference,
        differencePercentage,

        estimationSource: estimate.source,
        isApproximate: estimate.isApproximate
    };
}