import { number } from "zod"
import { PropmtOptions } from "../prompt/type.js";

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
    prompt?: PropmtOptions;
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