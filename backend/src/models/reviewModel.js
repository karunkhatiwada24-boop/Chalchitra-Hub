import pool from "../config/db.js";

export async function createReviewTable() {
  await pool.query(`CREATE TABLE IF NOT EXISTS reviews (
    id SERIAL PRIMARY KEY,
    film_id INTEGER NOT NULL REFERENCES films(id) ON DELETE CASCADE,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
    text VARCHAR(1000) NOT NULL,
    updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
    UNIQUE(film_id, user_id)
  )`);
}
export async function listReviews(filmId) {
  return (await pool.query(`SELECT r.*, u.name AS author FROM reviews r
    JOIN users u ON u.id=r.user_id WHERE r.film_id=$1 ORDER BY r.updated_at DESC`, [filmId])).rows;
}
export async function createReview(filmId, userId, rating, text) {
  return (await pool.query(`INSERT INTO reviews (film_id,user_id,rating,text)
    VALUES ($1,$2,$3,$4) RETURNING *`, [filmId,userId,rating,text])).rows[0];
}
export async function updateReview(id, userId, admin, rating, text) {
  return (await pool.query(`UPDATE reviews SET rating=$4,text=$5,updated_at=NOW()
    WHERE id=$1 AND (user_id=$2 OR $3) RETURNING *`, [id,userId,admin,rating,text])).rows[0];
}
export async function deleteReview(id, userId, admin) {
  return (await pool.query("DELETE FROM reviews WHERE id=$1 AND (user_id=$2 OR $3) RETURNING id", [id,userId,admin])).rowCount > 0;
}
