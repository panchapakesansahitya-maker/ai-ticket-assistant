import { Router } from "express";
import * as c from "../controllers/auth.controller";
const router = Router()
router.post("/register", c.register)
export default router