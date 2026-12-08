import { late } from "zod/v3";
import { PromptTemplate } from "./type.js";

export class PromptRegistry {
    private prompts = new Map<string, Map<number, PromptTemplate>>();

    register(prompt: PromptTemplate): void {
        let versions = this.prompts.get(prompt.name);

        if(!versions) {
            versions = new Map<number, PromptTemplate>();
            this.prompts.set(prompt.name, versions);
        }

        if(versions.has(prompt.version)) {
            throw new Error(
                    `Prompt ${prompt.name} version ${prompt.version} already exists`
                );
        }
        
        versions.set(prompt.version, prompt);
    }

    get(name: string, version?: number): PromptTemplate {
        const versions = this.prompts.get(name);

        if(!versions || versions.size === 0) {
            throw new Error(`Prompt not found ${name}`);
        }

        if(version !== undefined) {
            const prompt = versions.get(version);
            
            if(!prompt) {
                throw new Error(`Prompt ${name } verison ${version} not found`);
            }

            return prompt;
        }

        const latestVersion = Math.max(...versions.keys());

        return versions.get(latestVersion)!;

       
    }
}