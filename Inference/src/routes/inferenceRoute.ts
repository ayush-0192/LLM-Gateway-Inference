import { Router } from "express";
import { InferenceService } from "../inference/inferenceService.js";
import { inferenceSchema } from "./inferenceSchema.js";
import { success } from "zod";

export function createInferenceRequest(inferenceService: InferenceService) {
    const router = Router();

    router.post("/",async(req, res) => {
        const parsed = inferenceSchema.safeParse(req.body);

        if(!parsed.success) {
            return res.status(400).json({
                success: false,
                error: "Invalid inference request",
                details: parsed.error.flatten()
            });
        }

        try {
            const result = await inferenceService.generate(parsed.data);
            return res.status(200).json({
                success: true,
                data: result
            });
        }catch(error) {
            console.error("Inference failed:",error);
            return res.status(502).json({
                success: false,
                error: "Inference provider request failed"
            });
        }
    });
    return router;
}