import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable } from "../models/userModel.js";
import { createWatchlistTable } from "../models/watchlistModel.js";

export async function initDb() {
  await ensureDatabase();
  await testConnection();
  await createUsersTable();
  await createWatchlistTable();
}
