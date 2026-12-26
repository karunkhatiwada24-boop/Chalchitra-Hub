import { api } from "./client";
export const getFilms = () => api("/films");
export const createFilm = (body) => api("/films", { method: "POST", body });
export const updateFilm = (id, body) => api(`/films/${id}`, { method: "PUT", body });
export const deleteFilm = (id) => api(`/films/${id}`, { method: "DELETE" });
export const savePicture = (profilePicture) => api("/auth/picture", { method: "PATCH", body: { profilePicture } });
