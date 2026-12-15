import { api } from "./client";

export const getWatchlist = () => api("/watchlist");
export const createWatchlistItem = (item) => api("/watchlist", { method: "POST", body: item });
export const updateWatchlistItem = (id, item) => api(`/watchlist/${id}`, { method: "PATCH", body: item });
export const deleteWatchlistItem = (id) => api(`/watchlist/${id}`, { method: "DELETE" });
export const getAllWatchlistItems = () => api("/watchlist/admin/all");
