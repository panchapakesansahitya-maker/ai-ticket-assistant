import { Router } from "express";
import * as c from "../controllers/auth.controller";
import { validateBody } from "../middleware/validate";
import { loginSchema, registerSchema } from "../schemas";
const router = Router()
router.post("/register", validateBody(registerSchema), c.register)
router.post("/login", validateBody(loginSchema), c.login);
export default router