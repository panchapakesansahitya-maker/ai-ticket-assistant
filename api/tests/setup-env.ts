import dotenv from "dotenv";
dotenv.config({path: ".env.test"});

if (!process.env.DATABASE_URL?.includes("tickets_test")) {
    throw new Error("Tests must use the tickets_test database. Check api/.env.test");
}