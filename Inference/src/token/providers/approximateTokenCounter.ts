import { TokenCounter } from "../tokenCounter.js";
import { TokenCountRequest, TokenCountResult } from "../type.js";

export class ApproximateTokenCounter implements TokenCounter {
    async countTokens(request: TokenCountRequest): Promise<TokenCountResult> {
        const text  = request.message.map(message => message.content).join('\n');

        const inputToken = Math.ceil(text.length/4);

          return {
            provider: request.provider,
            model: request.model,
            inputToken: inputToken,
            source: "approximation",
            isApproximate: true
        };
    }
}