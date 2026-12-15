import { Request, Response } from "express";
import * as service from "../services/tickets.service";
import { HttpError } from "../middleware/errors";

const Statuses = ["open", "in_progress", "resolved"];
function parseId(raw: string): number {
  const id = Number(raw);
  if (!Number.isInteger(id) || id < 1)
    throw new HttpError(400, "id must be a positive integer");
  return id;
}

export async function list(req: Request, res: Response) {
  res.json(await service.listTickets());
}

export async function create(req: Request, res: Response) {
  const { title, description = "" } = req.body ?? {};
  if (typeof title != "string" || !title.trim()) {
    throw new HttpError(400, "title is required");
  }
  const ticket = await service.createTicket(title.trim(), String(description));
  res.status(201).json(ticket);
}

export async function getOne(req: Request, res: Response) {
  const id = parseId(req.params.id as string);
  const ticket = await service.getTicket(id);
  if (!ticket) throw new HttpError(404, "Ticket not found");
  res.json(ticket);
}

export async function update(req: Request, res: Response) {
  const id = parseId(req.params.id as string);
  const { status, title, description } = req.body ?? {};
  if (status && !Statuses.includes(status)) {
    throw new HttpError(400, `status must be one of ${Statuses.join(",")}`);
  }
  const ticket = await service.updateTicket(id, { status, description, title });
  if (!ticket) throw new HttpError(404, "Ticket not found");
  res.status(201).json(ticket);
}

export async function remove(req: Request, res: Response) {
  const id = parseId(req.params.id as string);
  const deleted = await service.deleteTicket(id)
  if (!deleted) throw new HttpError(404, "Ticket not found");
  res.sendStatus(204).json({message: `ticket ${id} deleted`})
}