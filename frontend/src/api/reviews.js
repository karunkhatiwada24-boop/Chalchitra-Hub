import { api } from "./client";
export const getReviews = (filmId) => api(`/reviews/film/${filmId}`);
export const createReview = (filmId, body) => api(`/reviews/film/${filmId}`, { method: "POST", body });
export const updateReview = (id, body) => api(`/reviews/${id}`, { method: "PUT", body });
export const deleteReview = (id) => api(`/reviews/${id}`, { method: "DELETE" });
