import { encoding_for_model, Tiktoken, TiktokenModel } from "tiktoken";
import { TokenCounter } from "../tokenCounter.js";
import { TokenCountRequest } from "../type.js";

export class OpenAITokenCounter implements TokenCounter {
    
    async countTokens(request: TokenCountRequest): Promise<number> {
        
        const encoding = encoding_for_model(request.model as TiktokenModel);

        try {
            let totalTokens = 0;

            for(const message of request.message) {
                // count role token
                totalTokens+= encoding.encode(message.role).length;

                // count message content tokens
                totalTokens+=encoding.encode(message.content).length;

                 // Approximate per-message formatting overhead
                totalTokens+=3;

            }
            totalTokens+=3;
            
            return totalTokens;
        } finally {
            encoding.free();
        }


    }
}