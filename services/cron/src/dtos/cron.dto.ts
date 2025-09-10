import { z } from "zod";
import cron from "node-cron";

export const CreateCronDto = z.object({
    name: z.string({ required_error: "api.validation.name.required" }).min(1, "api.validation.name.min"),
    description: z.string().optional(),
    schedule: z
        .string({ required_error: "api.validation.schedule.required" })
        .min(1, "api.validation.schedule.min")
        .refine((expr) => cron.validate(expr), { message: "api.validation.schedule.invalid" }),
    task: z.string({ required_error: "api.validation.task.required" }).min(1, "api.validation.task.min"),
    enabled: z.boolean().optional(),
    config: z.object({
        url: z.string().url(),
        method: z.enum(["GET","POST","PUT","DELETE","PATCH"]).default("GET"),
        headers: z.record(z.string()).optional(),
        body: z.any().optional()
    }).optional()
});

export const UpdateCronDto = CreateCronDto.partial();


