import { GoogleGenAI } from "@google/genai";
import { TokenCounter } from "../tokenCounter.js";
import { TokenCountRequest, TokenCountResult } from "../type.js";

export class GeminiTokenCounter implements TokenCounter {
    constructor(private readonly client: GoogleGenAI) {};

    async countTokens(request: TokenCountRequest): Promise<TokenCountResult> {

        // extract system instruction
        const systemInstructions = request.message
                                         .filter(message=>message.role==='system')
                                         .map(message=>message.content)
                                         .join("\n\n");
        
        // convert conversation message to gemini format
        const contents = request.message
                                .filter(message => message.role !== 'system')
                                .map(message=>({
                                    role: message.role === 'assistant' ? 'model': 'user',
                                    parts: [
                                        {
                                            text: message.content
                                        }
                                    ]
                                }));

        
        // Include system instruction as text for token estimation.
        // Gemini Developer API SDK does not accept it in countTokens config.
        if (systemInstructions) {
            contents.unshift({
                role: "user",
                parts: [{ text: systemInstructions }]
            });
        }
        
        // call the gemini token counting api
        const response =  await  this.client.models.countTokens({
            model: request.model,
            contents,
        });

        if(response.totalTokens === undefined) {
            throw new Error("Gemini did not return a token count");
        }

        //return response.totalTokens;
        return {
            provider: request.provider,
            model: request.model,
            inputToken: response.totalTokens,
            source: "provider_api",
            isApproximate: false
        };
    }
}