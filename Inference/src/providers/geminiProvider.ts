import { GoogleGenAI } from "@google/genai";
import { LLMProvider } from "../core/provider.js";
import { InferenceRequest, InferenceResponse } from "../core/type.js";
import {env} from "../config/env.js"

export class GeminiProvider implements LLMProvider  {
    private client: GoogleGenAI;

    constructor() {
        this.client = new GoogleGenAI({
            apiKey: env.geminiApikey
        });
    }

    async generate(request: InferenceRequest): Promise<InferenceResponse> {
        const systemMessage = request.message
                                .filter(message=>message.role==="system")
                                .map(message=>message.content)
                                .join("\n");
        
        const contents = request.message
                            .filter(message=>message.role !== "system")
                            .map(message=>({
                                role: message.role === "assistant" ? "model" : "user",
                                parts: [{text: message.content}]
                            }));
        
        
        const response = await this.client.models.generateContent({
            model: request.model,
            contents,
            config: {
                systemInstruction: systemMessage || "undefined",
                temperature: request.temperature,
                maxOutputTokens: request.maxOutputTokens
            }
        });

        return {
            content: response.text ?? "",
            provider: "gemini",
            model: request.model,
            usage: {
                inputTokens: response.usageMetadata?.promptTokenCount,
                outputTokens: response.usageMetadata?.candidatesTokenCount,
                totalTokens: response.usageMetadata?.totalTokenCount,
            }   
        };
    }
}