import { ModelConfig } from "./model.js";
import { InferenceRequest } from "./type.js";

export class ModelRequestValidator {
    vlidate(request: InferenceRequest, model: ModelConfig): void {
        if(request.maxOutputTokens !== undefined && request.maxOutputTokens <= 0) {
            throw new Error("Maxoutput token must be greater than zero")
        }

        if(request.maxOutputTokens !== undefined && request.maxOutputTokens > model.maxOutputTokens) {
            throw new Error(`Requested output tokens exceed model limit. 
                                Maximum allowed: ${model.maxOutputTokens}`
                        );
        }
    }
}