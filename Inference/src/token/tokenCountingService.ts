import { ApproximateTokenCounter } from "./providers/approximateTokenCounter.js";
import { TokenCounterError } from "./tokenCounterError.js";
import { TokenCounterRegistry } from "./tokenCounterRegistry.js";
import { TokenCounterErrorCode, TokenCountRequest, TokenCountResult } from "./type.js";

export class TokenCountingService {
    private fallbackCounter = new ApproximateTokenCounter();

    private fallbackAllowed: TokenCounterErrorCode[] = [
         "LOCAL_TOKENIZER_UNSUPPORTED",
         "COUNTING_UNAVAILABLE"
    ];

    constructor(private readonly registry: TokenCounterRegistry) {};

    async count(request: TokenCountRequest): Promise<TokenCountResult> {
        const counter = this.registry.get(request.provider);

        try {
            return await counter.countTokens(request);
        }catch(error) {
            if(!(error instanceof TokenCounterError)) {
                throw error;
            }

            if(!this.fallbackAllowed.includes(error.code)) {
                throw error;
            }

            const result = await this.fallbackCounter.countTokens(request);

            return {
                ... result,
                fallbackReason: error.message,
                fallbackErrorCode: error.code

            };
        }
    }
}