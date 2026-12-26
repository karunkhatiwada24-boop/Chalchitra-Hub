import { Router } from "express";
import { protect } from "../middleware/authMiddleware.js";
import { list, create, update, remove } from "../controllers/reviewController.js";

const router = Router();
router.get("/film/:filmId", list);
router.post("/film/:filmId", protect, create);
router.put("/:id", protect, update);
router.delete("/:id", protect, remove);
export default router;
