import bycrpt from "bcryptjs";
import pool from "../db";

export interface User {
    id: number;
    email: string;
    password_hash: string;
    created_at: string;
}

export type PublicUser = Omit<User, "password_hash">

export async function createUser(email: string, password: string): Promise<PublicUser> {
    const hash = await bycrpt.hash(password, 12);
    const { rows } = await pool.query<PublicUser>(
        "INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id, email, created_at",[email.toLowerCase(), hash]
    )
    return rows[0]
}

export async function findByEmail(email: string): Promise<User | null> {
    const { rows } = await pool.query<User>(
        "SELECT * FROM users WHERE email = $1",[email.toLowerCase()]
    )
    return rows[0] ?? null;
}