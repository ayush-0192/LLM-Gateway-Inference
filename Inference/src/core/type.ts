import { number } from "zod"

export type ProviderName = "gemini" | "openai"

export type MessageRole = "system" | "user" | "assistant"

export interface Message {
    role: MessageRole;
    content: string;
}

export interface InferenceRequest {
    provider:ProviderName;
    model: string; 
    message: Message[];
    temperature?: number;
    maxOutputTokens?: number;
}

export interface InferenceResponse {
    content: string;
    provider: string;
    model: string;
    usage?: {
        inputTokens?: number;
        outputTokens?: number;
        totalTokens?: number;
    }

}