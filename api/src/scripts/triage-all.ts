import "dotenv/config";
import pool from "../db";
import { triageTicket } from "../ai/triage";

async function main() {
    const {rows} = await pool.query(
        "SELECT id, title, description FROM tickets WHERE ai_triage IS NULL"
    )

    for (const t of rows) {
        const triage = await triageTicket(t.title, t.description)
        await pool.query(
            "UPDATE tickets SET ai_triage= $2 WHERE id = $1",[t.id, JSON.stringify(triage)]
        )
        console.log(t.id, t.title, "->", triage.category)
    }
    await pool.end()
}

main()