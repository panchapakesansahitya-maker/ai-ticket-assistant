import {Request, Response, NextFunction} from "express";

export class HttpError extends Error {
    constructor(public status: number, message: string) {
        super(message)
    }
}

export function notFound(req: Request, res: Response) {
    res.status(404).json({error: "Route not found"});
}

export function errorHandler(err: unknown, req: Request, res: Response, next: NextFunction) {
    if (err instanceof HttpError) {
        res.status(err.status).json({error: err.message});
    } else {
        console.error(err);
        res.status(500).json({error: "Something went wrong"});
    }
}