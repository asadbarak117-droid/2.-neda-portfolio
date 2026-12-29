import "dotenv/config";

import { Pool, PoolConfig } from "pg";

const isProduction = process.env.NODE_ENV === "production";

// Read and validate positive integer environment settings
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

// SSL configuration
const sslEnabled =
  process.env.DB_SSL === undefined
    ? isProduction
    : process.env.DB_SSL === "true";

const ssl = sslEnabled
  ? {
      rejectUnauthorized: process.env.DB_SSL_REJECT_UNAUTHORIZED !== "false",
    }
  : false;

// Connection pool configuration
const poolOptions = {
  max: getPositiveInteger("PGPOOL_MAX", 10),
  idleTimeoutMillis: getPositiveInteger("PG_IDLE_TIMEOUT", 30000),
  connectionTimeoutMillis: getPositiveInteger("PG_CONNECTION_TIMEOUT", 5000),
};

// Database configuration
let poolConfig: PoolConfig;

if (process.env.DATABASE_URL) {
  // Production or managed database connection
  poolConfig = {
    connectionString: process.env.DATABASE_URL,
    ...poolOptions,
    ssl,
  };
} else {
  // Local Docker PostgreSQL connection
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
    ssl,
  };
}

// PostgreSQL connection pool
export const pool = new Pool(poolConfig);

// Handle unexpected database errors
pool.on("error", (error: Error) => {
  console.error("Unexpected PostgreSQL pool error:", error.message);
});
