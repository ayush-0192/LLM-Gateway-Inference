import {z} from "zod"
export const inferenceSchema = z.object({
    provider: z.enum(["gemini", "openai"]),
    model: z.string().min(1),
    message: z.array(
        z.object({
            role: z.enum(["system", "user", "assistant"]),
            content: z.string().min(1)
        })
    ).min(1),

    prompt: z.object({
        name: z.string().min(1),
        version: z.number().int().positive().optional(),
        variables: z.record(z.string(), z.string()).optional()
    }).optional(),

    temperature: z.number().min(0).max(2).optional(),
    maxOutputTokens: z.number().int().positive().optional()
})