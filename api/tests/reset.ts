import pool from "../src/db";

export async function resetDb() {
    await pool.query("TRUNCATE tickets, users RESTART IDENTITY CASCADE")
}