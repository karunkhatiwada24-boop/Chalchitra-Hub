import { Router } from "express";
import { discoverMovies, getMovieDetails } from "../services/tmdb.js";

const router = Router();
router.get("/movies", async (req, res) => {
  const { query = "", mood = "", sort = "popular", page = "1" } = req.query;
  if (typeof page !== "string") return res.status(400).json({ message: "Invalid page" });
  res.json(await discoverMovies({ query, mood, sort, page: Number(page) }));
});
router.get("/movies/:id", async (req, res) => {
  res.json({ movie: await getMovieDetails(Number(req.params.id)) });
});
export default router;
