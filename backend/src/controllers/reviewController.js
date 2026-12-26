import * as reviews from "../models/reviewModel.js";
import { AppError } from "../utils/AppError.js";

function id(value) {
  const result = Number(value);
  if (!Number.isInteger(result) || result < 1) throw new AppError("Invalid id", 400);
  return result;
}
function details(body) {
  const { rating, text } = body ?? {};
  if (!Number.isInteger(rating) || rating < 1 || rating > 5 ||
      typeof text !== "string" || !text.trim() || text.trim().length > 1000) {
    throw new AppError("Provide a rating from 1 to 5 and a review up to 1000 characters", 400);
  }
  return { rating, text: text.trim() };
}
export async function list(req, res) {
  res.json({ reviews: await reviews.listReviews(id(req.params.filmId)) });
}
export async function create(req, res) {
  const { rating, text } = details(req.body);
  try {
    res.status(201).json({ review: await reviews.createReview(id(req.params.filmId), req.userId, rating, text) });
  } catch (err) {
    if (err.code === "23505") throw new AppError("You already reviewed this film", 409);
    if (err.code === "23503") throw new AppError("Film not found", 404);
    throw err;
  }
}
export async function update(req, res) {
  const { rating, text } = details(req.body);
  const review = await reviews.updateReview(id(req.params.id), req.userId, req.userRole === "admin", rating, text);
  if (!review) throw new AppError("Review not found", 404);
  res.json({ review });
}
export async function remove(req, res) {
  if (!await reviews.deleteReview(id(req.params.id), req.userId, req.userRole === "admin")) throw new AppError("Review not found", 404);
  res.status(204).end();
}
