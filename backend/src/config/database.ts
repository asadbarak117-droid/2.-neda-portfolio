import "dotenv/config";
import { Pool } from "pg";

// Validate required database environment variables
const requiredVariables = ["POSTGRES_DB", "POSTGRES_USER", "POSTGRES_PASSWORD"];

for (const variable of requiredVariables) {
  if (!process.env[variable]) {
    throw new Error(`Missing environment variable: ${variable}`);
  }
}

// PostgreSQL connection pool
export const pool = new Pool({
  host: process.env.PGHOST || "localhost",
  port: Number(process.env.PGPORT || 5433),
  database: process.env.POSTGRES_DB,
  user: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
});

// Handle unexpected database errors
pool.on("error", (error: Error) => {
  console.error("Unexpected PostgreSQL pool error:", error);
});

