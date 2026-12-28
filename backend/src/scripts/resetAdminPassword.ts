import { hash } from "bcryptjs";
import { pool } from "../config/database";

async function main(): Promise<void> {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    throw new Error("Admin email or password is missing.");
  }

  if (password.length < 16) {
    throw new Error("Password must contain at least 16 characters.");
  }

  const passwordHash = await hash(password, 12);

  const result = await pool.query(
    `
      UPDATE admin_users
      SET
        password_hash = $1,
        updated_at = CURRENT_TIMESTAMP
      WHERE email = $2
      RETURNING id, email, role, is_active
    `,
    [passwordHash, email],
  );

  if (result.rows.length === 0) {
    throw new Error("Admin account not found.");
  }

  console.log("Admin password reset successfully.");
  console.table(result.rows);
}

main()
  .catch((error: unknown) => {
    console.error(
      "Password reset failed:",
      error instanceof Error ? error.message : "Unknown error",
    );
    process.exitCode = 1;
  })
  .finally(async () => {
    await pool.end();
  });
