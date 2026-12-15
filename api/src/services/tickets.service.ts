import pool from "../db";
import { Ticket } from "../types";

export async function listTickets(): Promise<Ticket[]> {
    const { rows } = await pool.query<Ticket>(
        "SELECT * FROM tickets ORDER BY created_at DESC"
    );

    return rows;
}

export async function createTicket(title: string, description: string): Promise<Ticket> {
    const {rows} = await pool.query<Ticket>(
        "INSERT INTO tickets(title, description) VALUES($1, $2) RETURNING *",
        [title, description]
    );
    return rows[0];
}