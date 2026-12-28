import request from "supertest";
import app from "../src/app";
import pool from "../src/db";
import { resetDb } from "./reset";

beforeAll(() => resetDb());
afterAll(() => pool.end());

describe("POST /auth/register", () => {
  const email = `auth-${Date.now()}@emaple.com`;

  it("creates a user and never returns the hash (201)", async () => {
    const res = await request(app).post("/auth/register").send({
      email,
      password: "password123",
    });
    expect(res.status).toBe(201);
    expect(res.body.email).toBe(email);
    expect(res.body.password_hash).toBeUndefined();
  });

  it("rejects same email again",async() => {
    const res = await request(app).post("/auth/register").send({email,
        password: "password1234"
    })
    expect(res.status).toBe(409);
  })

  it("rejects a bad email and shot password (400)", async() => {
    const res = await request(app).post("/auth/register").send({
        email: "nop",
        password: "x"
    })
    expect(res.status).toBe(400)
  })

  it("rejects a wrong password at login(401)", async() => {
    const res = await request(app).post("/auth/login").send({
        email,
        password: "testpass12367"
    })
    expect(res.status).toBe(401);
  })
});
