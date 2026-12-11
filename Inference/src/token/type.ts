import { Message, ProviderName } from "../core/type.js";

export interface TokenCountRequest {
    provider: ProviderName;
    model: string;
    message: Message[];
}

export type TokenCountSource = 
 | "provider_api"
 | "local_tokenizer"
 | "approximation";


 export interface TokenCountResult {
    provider: ProviderName;
    model: string;
    inputToken: number;
    source: TokenCountSource;
    isApproximate: boolean;

    fallbackReason?: string;
    fallbackErrorCode?: TokenCounterErrorCode;
 }

export interface TokenUsage {
    inputToken: number;
    outputToken: number;
    totalTokens: number;
}


export type TokenCounterErrorCode =
  | "LOCAL_TOKENIZER_UNSUPPORTED"
  | "PROVIDER_MODEL_UNSUPPORTED"
  | "COUNTING_UNAVAILABLE"
  | "AUTHENTICATION"
  | "RATE_LIMITED"
  | "PROVIDER_UNAVAILABLE"
  | "UNKNOWN";

/*


export interface TokenBudget {
    contextWindow: number;
    inputBudget: number;
    outputBudget: number;
    reservedToken: number;
}
*/