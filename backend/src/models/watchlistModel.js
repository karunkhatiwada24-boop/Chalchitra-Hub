import pool from "../config/db.js";

export async function createWatchlistTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS watchlist_items (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      title VARCHAR(160) NOT NULL,
      year INTEGER NOT NULL CHECK (year BETWEEN 1888 AND 2100),
      genre VARCHAR(80) NOT NULL,
      notes VARCHAR(500) NOT NULL DEFAULT '',
      watched BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
}

const columns = "id, user_id, title, year, genre, notes, watched, created_at, updated_at";

export async function listForUser(userId) {
  const result = await pool.query(
    `SELECT ${columns} FROM watchlist_items WHERE user_id = $1 ORDER BY created_at DESC`,
    [userId],
  );
  return result.rows;
}

export async function listAll() {
  const result = await pool.query(
    `SELECT ${columns} FROM watchlist_items ORDER BY created_at DESC`,
  );
  return result.rows;
}

export async function createForUser(userId, item) {
  const result = await pool.query(
    `INSERT INTO watchlist_items (user_id, title, year, genre, notes)
     VALUES ($1, $2, $3, $4, $5) RETURNING ${columns}`,
    [userId, item.title.trim(), item.year, item.genre.trim(), (item.notes || "").trim()],
  );
  return result.rows[0];
}

export async function updateForUser(id, userId, item) {
  const result = await pool.query(
    `UPDATE watchlist_items SET title = COALESCE($3, title), year = COALESCE($4, year),
       genre = COALESCE($5, genre), notes = COALESCE($6, notes),
       watched = COALESCE($7, watched), updated_at = NOW()
     WHERE id = $1 AND user_id = $2 RETURNING ${columns}`,
    [id, userId, item.title?.trim() ?? null, item.year ?? null, item.genre?.trim() ?? null, item.notes === undefined ? null : item.notes.trim(), item.watched ?? null],
  );
  return result.rows[0];
}

export async function deleteForUser(id, userId) {
  const result = await pool.query(
    "DELETE FROM watchlist_items WHERE id = $1 AND user_id = $2 RETURNING id",
    [id, userId],
  );
  return result.rowCount > 0;
}
