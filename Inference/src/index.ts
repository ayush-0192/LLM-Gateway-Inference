import { createProviderFactory } from "./inference/providerFactory.js";
import { createModelFactory } from "./inference/modelFactory.js";
import { InferenceService } from "./inference/inferenceService.js";
import { createApp } from "./app.js";
import { createPromptManager } from "./inference/promptFactory.js";


// temp wiring modela and provider factory later move to type di
const providerRegistry = createProviderFactory();
const modelRegistry = createModelFactory();
const promptManager = createPromptManager();

export const inferenceService = new InferenceService(
  providerRegistry,
  modelRegistry,
  promptManager
);

const app = createApp(inferenceService);

const PORT = Number(process.env.PORT ?? 8080);

app.listen(PORT,()=>{console.log(`Inference service running on port ${PORT}`);});