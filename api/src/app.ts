import express from "express";
import cors from "cors";
import pool from "./db";
import ticketsRouter from "./routes/tickets.routes"
import authRouter from "./routes/auth.routes"
import { errorHandler, notFound } from "./middleware/errors";
import { requireAuth } from "./middleware/requireAuth";
const app = express();

app.use(cors({origin: "http://localhost:4200"}));
app.use(express.json());
app.use("/tickets", requireAuth, ticketsRouter);
app.use("/auth", authRouter);
app.use(notFound);
app.use(errorHandler);
export default app;