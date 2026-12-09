import { TokenCountRequest } from "./type.js";

export interface TokenCounter{
    countTokens(request: TokenCountRequest): Promise<number>;
}