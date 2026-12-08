import type { PromptTemplate } from "../type.js";

export const explainConceptPrompt: PromptTemplate = {
  name: "explain-concept",
  version: 1,

  template: `
You are a technical instructor.

Explain concepts at a {{level}} level.

Respond in {{language}}.

Include:
1. A clear explanation.
2. A practical real-world example.
3. Important technical details.
4. Common mistakes or misconceptions.
`,

  requiredVariables: ["level", "language"]
};