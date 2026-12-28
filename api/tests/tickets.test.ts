import app from "../src/app";
import pool from "../src/db";
import { getToken } from "./helpers";
import { resetDb } from "./reset";
import request from "supertest"
let token:String = "";
beforeAll(() => resetDb())
beforeAll(async() => {
    token = await getToken()
})
afterAll(() => pool.end());

describe("Get tickets", () => {
    it("rejects on no token with (401)", async() => {
        const res = await request(app).get("/tickets")
        expect(res.status).toBe(401)
    })

    it("rejects on bad token with (401)", async() => {
        const res = await request(app).get("/tickets").set("Authorization", `Bearer test`)
        expect(res.status).toBe(401)
    })

    it("Creates ticket when body has title ", async() => {
        const res = await request(app).post("/tickets").set("Authorization", `Bearer ${token}`).send({
            title: "Test ticket"
        })
        expect(res.status).toBe(201)
    })

    it("rejects on bad ticket request - no title with (400)", async() => {
        const res = await request(app).post("/tickets").set("Authorization", `Bearer ${token}`).send({
            title: ""
        })
        expect(res.status).toBe(400)
    })
    
})