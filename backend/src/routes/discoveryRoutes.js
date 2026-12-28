import { Router } from "express";
import { discoverMovies } from "../services/tmdb.js";

const router = Router();
router.get("/movies", async (req, res) => {
  const { query = "", mood = "", sort = "popular", page = "1" } = req.query;
  if (typeof page !== "string") return res.status(400).json({ message: "Invalid page" });
  res.json(await discoverMovies({ query, mood, sort, page: Number(page) }));
});
export default router;
