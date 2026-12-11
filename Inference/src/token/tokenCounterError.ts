import { TokenCounterErrorCode } from "./type.js";

export class TokenCounterError extends Error {
    constructor(public readonly code: TokenCounterErrorCode,message: string) {
        super(message);
        this.name = "TokenCounterError";
    };

}