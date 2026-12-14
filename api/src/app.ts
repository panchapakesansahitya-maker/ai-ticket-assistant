import express from "express";
import cors from "cors";
import pool from "./db";

const app = express();

app.use(cors({origin: "http://localhosy:4200"}));
app.use(express.json());
app.get("/health", async(_req, res) => {
    await pool.query("SELECT 1");
    res.json({ok:true});
})

export default app