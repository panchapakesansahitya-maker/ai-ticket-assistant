import {Router} from "express";
import * as c from "../controllers/tickets.controller"
import { validateBody } from "../middleware/validate";
import { createTicketSchema, updateTicketSchema } from "../schemas";
const router = Router();

router.get("/", c.list);
router.post("/", validateBody(createTicketSchema), c.create);
router.get("/:id",c.getOne);
router.patch("/:id", validateBody(updateTicketSchema),c.update);
router.delete("/:id",c.remove);
export default router;
