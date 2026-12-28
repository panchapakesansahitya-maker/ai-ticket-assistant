import request from "supertest";
import app from "../src/app";


export async function getToken(): Promise<string> {
    const email: String = `test-${Date.now()}-${Math.floor(Math.random() *1e6)}@example.com`;
    const password: String = "password123";
    await request(app).post("/auth/register").send({
        email, password
    }).expect(201);
    const res = await request(app).post("/auth/login").send({email, password}).expect(200);
    return res.body.token
}