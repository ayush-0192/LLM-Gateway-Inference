import { InferenceResponse, InferenceRequest } from "./type.js";

export interface LLMProvider {
    generate(request: InferenceRequest): Promise<InferenceResponse>;
}

