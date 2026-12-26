import { Router } from "express";
import { protect, authorize } from "../middleware/authMiddleware.js";
import { list, create, update, remove } from "../controllers/filmController.js";

const router = Router();
router.get("/", list);
router.post("/", protect, authorize("admin"), create);
router.put("/:id", protect, authorize("admin"), update);
router.delete("/:id", protect, authorize("admin"), remove);
export default router;
