import { createProviderFactory } from "./inference/providerFactory.js";
import { createModelFactory } from "./inference/modelFactory.js";
import { InferenceService } from "./inference/inferenceService.js";


// temp wiring modela and provider factory later move to type di
const providerRegistry = createProviderFactory();
const modelRegistry = createModelFactory();

export const inferenceService = new InferenceService(
  providerRegistry,
  modelRegistry
);