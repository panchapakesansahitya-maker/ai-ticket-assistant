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

export async function getTicket(id: number): Promise<Ticket | null> {
    const { rows } = await pool.query<Ticket>(
        "SELECT * FROM tickets where id = $1",[id]
    );
    return rows[0] ?? null;
}

export async function updateTicket(
    id: number,
    fields: Partial<Ticket>
): Promise<Ticket | null> {
    const { rows } = await pool.query<Ticket>(
        `UPDATE tickets
            SET title = COALESCE($2, title),
                description = COALESCE($3, description),
                status = COALESCE($4, status),
                updated_at = now()
        WHERE id = $1
        RETURNING *`,[id, fields.title??null,fields.description??null,fields.status??null]
    )
    return rows[0] ?? null
}

export async function deleteTicket(id: number): Promise<boolean> {
    const result = await pool.query(
        "DELETE FROM tickets WHERE id=$1",[id]);
    return (result.rowCount ?? 0) > 0
}