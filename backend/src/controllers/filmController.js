import * as films from "../models/filmModel.js";
import { AppError } from "../utils/AppError.js";
import { isImageData } from "../utils/imageData.js";

function filmId(req) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) throw new AppError("Invalid film id", 400);
  return id;
}
function filmDetails(body, editing = false) {
  const { title, year, genre, synopsis, poster } = body ?? {};
  if (typeof title !== "string" || !title.trim() || title.trim().length > 160 ||
      !Number.isInteger(year) || year < 1888 || year > 2100 ||
      typeof genre !== "string" || !genre.trim() || genre.trim().length > 80 ||
      typeof synopsis !== "string" || !synopsis.trim() || synopsis.trim().length > 1000 ||
      ((!editing || poster != null) && !isImageData(poster))) {
    throw new AppError("Provide a title, year, genre, synopsis and a PNG, JPEG or WebP poster", 400);
  }
  return { title: title.trim(), year, genre: genre.trim(), synopsis: synopsis.trim(), poster };
}
export async function list(req, res) {
  res.json({ films: await films.listFilms() });
}
export async function create(req, res) {
  res.status(201).json({ film: await films.createFilm(filmDetails(req.body)) });
}
export async function update(req, res) {
  const film = await films.updateFilm(filmId(req), filmDetails(req.body, true));
  if (!film) throw new AppError("Film not found", 404);
  res.json({ film });
}
export async function remove(req, res) {
  if (!await films.deleteFilm(filmId(req))) throw new AppError("Film not found", 404);
  res.status(204).end();
}
