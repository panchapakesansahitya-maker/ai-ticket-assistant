import {Request, Response} from "express";
import * as service from "../services/tickets.service";
import { HttpError } from "../middleware/errors";

export async function list(req: Request, res: Response) {
    res.json(await service.listTickets());
}

export async function create(req: Request, res: Response) {
    const {title, description=""} = req.body ?? {};
    if (typeof title != "string" || !title.trim()) {
        throw new HttpError(400, "title is required");
    }
    const ticket = await service.createTicket(title.trim(), String(description));
    res.status(201).json(ticket);
}
