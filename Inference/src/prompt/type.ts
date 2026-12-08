export interface PromptTemplate {
    name: string;
    version: number;
    template: string;
    requiredVariables: string[]
}

export interface RenderedPrompt {
    name: string;
    version: number;
    content: string;
}

export interface PropmtOptions {
    name: string;
    versions?: number;
    variables?: Record<string, string>;
}