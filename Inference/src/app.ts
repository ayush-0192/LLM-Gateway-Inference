import express from "express"
import { InferenceService } from "./inference/inferenceService.js";
import { createInferenceRequest } from "./routes/inferenceRoute.js";

export function createApp(inferenceService: InferenceService) {
    const app = express();
    
    app.use(express.json());

    app.get("/health",(_req, res)=>{
        res.status(200).json({
            status: "healthy"
        });
    });

    app.use("/api/v1/inference",createInferenceRequest(inferenceService));

    return app;
}