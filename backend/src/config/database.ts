import "dotenv/config";

import { Pool, PoolConfig } from "pg";

const isProduction = process.env.NODE_ENV === "production";

// Validate positive integer environment settings
const getPositiveInteger = (name: string, defaultValue: number): number => {
  const value = process.env[name];

  if (value === undefined || value.trim() === "") {
    return defaultValue;
  }

  const parsed = Number(value);

  if (!Number.isSafeInteger(parsed) || parsed <= 0) {
    throw new Error(`Invalid environment variable: ${name}`);
  }

  return parsed;
};

// Local database SSL configuration
const localSslEnabled =
  process.env.DB_SSL === "true" ||
  (process.env.DB_SSL === undefined && isProduction);

// Connection pool configuration
const poolOptions = {
  max: getPositiveInteger("PGPOOL_MAX", 5),
  idleTimeoutMillis: getPositiveInteger("PG_IDLE_TIMEOUT", 10000),
  connectionTimeoutMillis: getPositiveInteger("PG_CONNECTION_TIMEOUT", 30000),
};

let poolConfig: PoolConfig;

// Neon or another managed PostgreSQL database
if (process.env.DATABASE_URL) {
  // Parse Neon connection string
  const neonUrl = new URL(process.env.DATABASE_URL);

  // Explicitly use PostgreSQL port 5432
  // This prevents local PGPORT=5433 from affecting Neon
  neonUrl.port = "5432";

  poolConfig = {
    connectionString: neonUrl.toString(),
    ...poolOptions,
    enableChannelBinding: true,

    // SSL is configured through sslmode=require
    // in the Neon connection string.
  };
} else {
  // Local Docker PostgreSQL configuration
  const requiredVariables = [
    "POSTGRES_DB",
    "POSTGRES_USER",
    "POSTGRES_PASSWORD",
  ];

  for (const variable of requiredVariables) {
    if (!process.env[variable]) {
      throw new Error(`Missing environment variable: ${variable}`);
    }
  }

  poolConfig = {
    host: process.env.PGHOST || "localhost",
    port: getPositiveInteger("PGPORT", 5433),
    database: process.env.POSTGRES_DB,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,

    ...poolOptions,

    ssl: localSslEnabled ? { rejectUnauthorized: true } : false,
  };
}

// PostgreSQL connection pool
export const pool = new Pool(poolConfig);

// Handle unexpected database errors
pool.on("error", (error: Error) => {
  console.error("Unexpected PostgreSQL pool error:", error.message);
});
