import pool from "../config/db.js";

export async function createUsersTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role VARCHAR(20) NOT NULL DEFAULT 'user'
        CHECK (role IN ('admin', 'user')),
      terms_accepted BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
  await pool.query("ALTER TABLE users ADD COLUMN IF NOT EXISTS profile_picture TEXT");
}

const PUBLIC_COLUMNS = "id, name, email, role, terms_accepted, created_at, profile_picture";

export async function findByEmail(email) {
  const result = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
  return result.rows[0];
}

export async function findById(id) {
  const result = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = $1`,
    [id],
  );
  return result.rows[0];
}

export async function createUser(name, email, passwordHash, termsAccepted = true, profilePicture = null) {
  const result = await pool.query(
    `INSERT INTO users (name, email, password_hash, terms_accepted, profile_picture)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING ${PUBLIC_COLUMNS}`,
    [name, email, passwordHash, termsAccepted, profilePicture],
  );
  return result.rows[0];
}

export async function updatePicture(id, picture) {
  const result = await pool.query(
    `UPDATE users SET profile_picture = $2 WHERE id = $1 RETURNING ${PUBLIC_COLUMNS}`,
    [id, picture],
  );
  return result.rows[0];
}
