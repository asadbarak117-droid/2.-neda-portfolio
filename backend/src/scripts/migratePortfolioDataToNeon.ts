import "dotenv/config";

import { Pool } from "pg";
import { pool as neonPool } from "../config/database";

// Local Docker PostgreSQL connection
const localPool = new Pool({
  host: process.env.PGHOST || "localhost",
  port: Number(process.env.PGPORT || 5433),
  database: process.env.POSTGRES_DB,
  user: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  max: 2,
  connectionTimeoutMillis: 10000,
});

async function copyTable(
  table: "site_settings" | "contact_messages",
  columns: readonly string[],
): Promise<number> {
  const result = await localPool.query(
    `SELECT ${columns.join(", ")}
     FROM ${table}
     ORDER BY id`,
  );

  for (const row of result.rows) {
    const placeholders = columns.map((_, index) => `$${index + 1}`).join(", ");

    const updates = columns
      .filter((column) => column !== "id")
      .map((column) => `${column} = EXCLUDED.${column}`)
      .join(", ");

    const sql = `
      INSERT INTO ${table} (${columns.join(", ")})
      VALUES (${placeholders})
      ON CONFLICT (id)
      DO UPDATE SET ${updates}
    `;

    await neonPool.query(
      sql,
      columns.map((column) => row[column]),
    );
  }

  return result.rows.length;
}

async function main(): Promise<void> {
  if (!process.env.DATABASE_URL) {
    throw new Error("Neon DATABASE_URL is missing.");
  }

  let transactionStarted = false;

  try {
    const source = await localPool.query(
      "SELECT current_database() AS database",
    );

    const target = await neonPool.query(
      "SELECT current_database() AS database",
    );

    console.log("Local database:", source.rows[0].database);
    console.log("Target database:", target.rows[0].database);

    const settingsColumns = [
      "id",
      "site_name",
      "tagline",
      "logo_url",
      "favicon_url",
      "contact_email",
      "theme_settings",
      "seo_defaults",
      "created_at",
      "updated_at",
    ] as const;

    const contactColumns = [
      "id",
      "name",
      "email",
      "subject",
      "message",
      "status",
      "read_at",
      "replied_at",
      "created_at",
    ] as const;

    await neonPool.query("BEGIN");
    transactionStarted = true;

    const settingsCount = await copyTable("site_settings", settingsColumns);

    const contactCount = await copyTable("contact_messages", contactColumns);

    // Synchronize the Contact Messages ID sequence
    await neonPool.query(`
      SELECT setval(
        pg_get_serial_sequence(
          'public.contact_messages',
          'id'
        ),
        COALESCE(MAX(id), 1),
        MAX(id) IS NOT NULL
      )
      FROM public.contact_messages
    `);

    // Admin account is intentionally not transferred.
    console.log("Admin accounts: SKIPPED");

    await neonPool.query("COMMIT");
    transactionStarted = false;

    console.log("\nDATA MIGRATION SUCCESSFUL");
    console.log("Site settings:", settingsCount);
    console.log("Contact messages:", contactCount);
  } catch (error) {
    if (transactionStarted) {
      await neonPool.query("ROLLBACK");
    }

    throw error;
  } finally {
    await Promise.all([localPool.end(), neonPool.end()]);
  }
}

main().catch((error: unknown) => {
  console.error(
    "Migration failed:",
    error instanceof Error ? error.message : "Unknown error",
  );

  process.exitCode = 1;
});
