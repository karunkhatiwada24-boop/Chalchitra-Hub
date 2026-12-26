import pool from "../config/db.js";

export async function createFilmTable() {
  await pool.query(`CREATE TABLE IF NOT EXISTS films (
    id SERIAL PRIMARY KEY,
    title VARCHAR(160) NOT NULL,
    year INTEGER NOT NULL,
    genre VARCHAR(80) NOT NULL,
    synopsis VARCHAR(1000) NOT NULL,
    poster TEXT NOT NULL,
    updated_at TIMESTAMP NOT NULL DEFAULT NOW()
  )`);
}

export async function listFilms() {
  return (await pool.query("SELECT * FROM films ORDER BY updated_at DESC, id DESC")).rows;
}
export async function createFilm(film) {
  return (await pool.query(
    "INSERT INTO films (title, year, genre, synopsis, poster) VALUES ($1,$2,$3,$4,$5) RETURNING *",
    [film.title, film.year, film.genre, film.synopsis, film.poster],
  )).rows[0];
}
export async function updateFilm(id, film) {
  return (await pool.query(
    `UPDATE films SET title=$2, year=$3, genre=$4, synopsis=$5,
      poster=COALESCE($6,poster), updated_at=NOW() WHERE id=$1 RETURNING *`,
    [id, film.title, film.year, film.genre, film.synopsis, film.poster ?? null],
  )).rows[0];
}
export async function deleteFilm(id) {
  return (await pool.query("DELETE FROM films WHERE id=$1 RETURNING id", [id])).rowCount > 0;
}
