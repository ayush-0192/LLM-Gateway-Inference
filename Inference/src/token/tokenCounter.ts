import { TokenCountRequest, TokenCountResult } from "./type.js";

export interface TokenCounter{
    countTokens(request: TokenCountRequest): Promise<TokenCountResult>;
}