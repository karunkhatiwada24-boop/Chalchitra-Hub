import { Router } from "express";
import { protect, authorize } from "../middleware/authMiddleware.js";
import { validateBody } from "../middleware/validateMiddleware.js";
import { validateWatchlistItem } from "../utils/watchlistValidator.js";
import { createMine, deleteMine, listAll, listMine, updateMine } from "../controllers/watchlistController.js";

const router = Router();
router.use(protect);
router.get("/", listMine);
router.post("/", validateBody(validateWatchlistItem), createMine);
router.patch("/:id", validateBody((body) => validateWatchlistItem(body, { partial: true })), updateMine);
router.delete("/:id", deleteMine);
router.get("/admin/all", authorize("admin"), listAll);

export default router;
