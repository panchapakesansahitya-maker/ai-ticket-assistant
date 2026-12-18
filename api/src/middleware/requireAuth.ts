import {Request, Response, NextFunction} from "express";
import jwt from "jsonwebtoken";
import { HttpError } from "./errors";

export function requireAuth(req: Request, res: Response, next: NextFunction) {
    const [scheme, token] = (req.headers.authorization ?? "").split(" ")
    if  (scheme !== "Bearer" || !token) throw new HttpError(401, "Missing token");
    try {
        const payload = jwt.verify(
            token,
            process.env.JWT_SECRET!
        ) as jwt.JwtPayload
        res.locals.userId = Number(payload.sub)
        next()
    } catch (error) {
        throw new HttpError(401, "Invalid or expired token");
    }
}