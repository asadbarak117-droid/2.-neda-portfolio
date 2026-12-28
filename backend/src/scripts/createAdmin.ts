import { hash } from "bcryptjs";
import { pool } from "../config/database";

async function main(): Promise<void> {
  const fullName = process.env.ADMIN_NAME?.trim();
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!fullName || !email || !password) {
    throw new Error("Admin details are missing.");
  }

  if (password.length < 12) {
    throw new Error("Password must contain at least 12 characters.");
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Invalid email address.");
  }

  // Check whether the admin already exists
  const existingAdmin = await pool.query(
    "SELECT id FROM admin_users WHERE email = $1",
    [email],
  );

  if (existingAdmin.rows.length > 0) {
    throw new Error("An admin with this email already exists.");
  }

  // Hash the password
  const passwordHash = await hash(password, 12);

  // Create admin using parameterized SQL
  const result = await pool.query(
    `
      INSERT INTO admin_users (
        full_name,
        email,
        password_hash,
        role,
        is_active
      )
      VALUES ($1, $2, $3, 'admin', TRUE)
      RETURNING id, full_name, email, role, created_at
    `,
    [fullName, email, passwordHash],
  );

  console.log("Admin account created successfully!");
  console.table(result.rows);
}

main()
  .catch((error: unknown) => {
    console.error(
      "Admin creation failed:",
      error instanceof Error ? error.message : "Unknown error",
    );
    process.exitCode = 1;
  })
  .finally(async () => {
    await pool.end();
  });
