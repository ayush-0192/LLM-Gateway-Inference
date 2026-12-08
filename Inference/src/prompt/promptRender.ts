import { PromptTemplate, RenderedPrompt } from "./type.js";

export class PromptRenderer {
    render(prompt: PromptTemplate, variables: Record<string, string> = {}): RenderedPrompt {
        // validate the required variable
        for(const variable of prompt.requiredVariables) {
            const value = variables[variable];

            if(typeof value !== "string" || value.trim() === "") {
                throw new Error(`Missing required prompt variable: ${variable}`);
            }
        }

        const content = prompt.template.replace(
            /{{\s*([a-zA-Z0-9_]+)\s*}}/g,
            (placeHolder, variable: string) => {
                if(!Object.prototype.hasOwnProperty.call(variables, variable)) {
                    throw new Error(`Missing prompt variable: ${variable}`);
                }

                return variables[variable]
            }
        );

        return {
            name: prompt.name,
            version: prompt.version,
            content
        };
    }
}