import {z} from "zod";

export const registerSchema = z.object({
    email: z.email(),
    password: z.string().min(8, "nust be at leasy 8 characters"),
});

export const loginSchema = z.object({
    email: z.email(),
    password: z.string().min(1, "is requried")
})

export const createTicketSchema = z.object({
    title: z.string().trim().min(1, "is required").max(200),
    description: z.string().max(5000).default("")
})

export const updateTicketSchema = z.object({
    title: z.string().trim().min(1).max(200).optional(),
    description: z.string().max(5000).optional(),
    status: z.enum(["open", "in_progress", "resolved"]).optional()
})