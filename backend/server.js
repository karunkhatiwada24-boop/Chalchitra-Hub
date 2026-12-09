import "dotenv/config";
import { createApp } from "./src/app.js";
import { initDb } from "./src/config/initDb.js";

const PORT = Number(process.env.PORT) || 8000;
const app = createApp();

async function start() {
  try {
    await initDb();
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Could not start the server:", error.message);
    process.exitCode = 1;
  }
}

start();
