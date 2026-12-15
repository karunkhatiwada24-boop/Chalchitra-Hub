import { AppError } from "../utils/AppError.js";
import * as watchlist from "../models/watchlistModel.js";

function itemId(req) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) throw new AppError("Invalid watchlist item id", 400);
  return id;
}

export async function listMine(req, res) {
  res.json({ items: await watchlist.listForUser(req.userId) });
}

export async function createMine(req, res) {
  const item = await watchlist.createForUser(req.userId, req.body);
  res.status(201).json({ item });
}

export async function updateMine(req, res) {
  const item = await watchlist.updateForUser(itemId(req), req.userId, req.body);
  if (!item) throw new AppError("Watchlist item not found", 404);
  res.json({ item });
}

export async function deleteMine(req, res) {
  const deleted = await watchlist.deleteForUser(itemId(req), req.userId);
  if (!deleted) throw new AppError("Watchlist item not found", 404);
  res.status(204).end();
}

export async function listAll(req, res) {
  res.json({ items: await watchlist.listAll() });
}
