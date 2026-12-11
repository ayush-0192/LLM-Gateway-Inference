import { createProviderFactory } from "./inference/providerFactory.js";
import { createModelFactory } from "./inference/modelFactory.js";
import { InferenceService } from "./inference/inferenceService.js";
import { createApp } from "./app.js";
import { createPromptManager } from "./inference/promptFactory.js";
import { createTokenCounterRegistry } from "./inference/tokenCounterFactory.js";
import { geminiClient } from "./config/geminiClient.js";
import { TokenCountingService } from "./token/tokenCountingService.js";


// temp wiring modela and provider factory later move to type di
const providerRegistry = createProviderFactory();
const modelRegistry = createModelFactory();
const promptManager = createPromptManager();
const tokenCounterRegistry = createTokenCounterRegistry(geminiClient);
const tokenCountingService = new TokenCountingService(tokenCounterRegistry);




export const inferenceService = new InferenceService(
  providerRegistry,
  modelRegistry,
  promptManager,
  tokenCountingService
);

const app = createApp(inferenceService);

const PORT = Number(process.env.PORT ?? 8080);

app.listen(PORT,()=>{console.log(`Inference service running on port ${PORT}`);});