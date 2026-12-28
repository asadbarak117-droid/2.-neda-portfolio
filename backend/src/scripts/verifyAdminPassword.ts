import { compare } from "bcryptjs";
import { pool } from "../config/database";

async function main(): Promise<void> {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    throw new Error("Admin credentials are missing.");
  }

  const result = await pool.query(
    `SELECT password_hash, is_active
     FROM admin_users
     WHERE email = $1
     LIMIT 1`,
    [email],
  );

  if (result.rows.length === 0) {
    console.log("Admin account: NOT FOUND");
    return;
  }

  const matches = await compare(password, result.rows[0].password_hash);

  console.log("Admin account: FOUND");
  console.log("Account active:", result.rows[0].is_active);
  console.log("Password matches stored hash:", matches);
}

main()
  .catch((error: unknown) => {
    console.error("Verification failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await pool.end();
  });
