import {Router} from "express";
import * as c from "../controllers/tickets.controller"
const router = Router();

router.get("/", c.list);
router.post("/", c.create);
router.get("/:id",c.getOne);
router.patch("/:id",c.update);
router.delete("/:id",c.remove);
export default router;
