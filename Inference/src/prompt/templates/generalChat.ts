import type { PromptTemplate } from "../type.js";

export const generalChatPrompt: PromptTemplate = {
  name: "general-chat",
  version: 1,

  template: `
You are a helpful AI assistant.

Provide accurate, clear, and useful answers.
If you are uncertain, acknowledge the uncertainty.
Use examples when they improve understanding.
`,

  requiredVariables: []
};