import { Router } from "express";
import { register, login, logout, me, setPicture } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";
import { validateBody } from "../middleware/validateMiddleware.js";
import { validateRegister, validateLogin } from "../utils/validator.js";

const router = Router();

router.post("/register", validateBody(validateRegister), register);
router.post("/login", validateBody(validateLogin), login);
router.post("/logout", logout);
router.get("/me", protect, me);
router.patch("/picture", protect, setPicture);

export default router;
