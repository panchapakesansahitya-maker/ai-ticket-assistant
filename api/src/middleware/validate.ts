import {Request, Response, NextFunction} from "express";
import {z} from "zod";
import { HttpError } from "./errors";

export function validateBody(schema: z.ZodType) {
    return (req: Request, res: Response, next: NextFunction) => {
        const result = schema.safeParse(req.body ?? {})
        if (!result.success) {
            const message = result.error.issues
                .map((issue) => `${issue.path.join(".") || "body"} ${issue.message}`)
                .join("; ")
            throw new HttpError(400, message)
        } 
        req.body = result.data;
        next();
    }
}