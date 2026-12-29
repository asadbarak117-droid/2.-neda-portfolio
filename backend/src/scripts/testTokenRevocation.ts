import "dotenv/config";
import jwt from "jsonwebtoken";

import { pool } from "../config/database";

const BASE_URL = "http://127.0.0.1:5000";
const ADMIN_ID = "1";
const COOKIE_NAME = "portfolio_admin_token";

async function main(): Promise<void> {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is missing.");
  }

  // Read current administrator state
  const adminResult = await pool.query(
    `
      SELECT id, role, is_active, token_version
      FROM admin_users
      WHERE id = $1
      LIMIT 1
    `,
    [ADMIN_ID],
  );

  const admin = adminResult.rows[0];

  if (!admin || !admin.is_active) {
    throw new Error("Admin account is unavailable.");
  }

  const currentVersion = Number(admin.token_version);

  // Generate a temporary JWT
  const token = jwt.sign(
    {
      role: admin.role,
      tokenVersion: currentVersion,
    },
    secret,
    {
      subject: String(admin.id),
      expiresIn: "5m",
      algorithm: "HS256",
    },
  );

  const cookie = `${COOKIE_NAME}=${token}`;

  try {
    // 1. TEST INITIAL AUTHENTICATION
    console.log("\n1. TEST INITIAL AUTHENTICATION");

    const initialResponse = await fetch(`${BASE_URL}/api/admin/projects`, {
      method: "GET",
      headers: {
        Cookie: cookie,
      },
    });

    if (initialResponse.status !== 200) {
      throw new Error(
        `Initial authentication failed: ${initialResponse.status}`,
      );
    }

    console.log("INITIAL AUTHENTICATION PASSED");

    // 2. TEST LOGOUT
    console.log("\n2. TEST LOGOUT");

    const frontendOrigin = new URL(
      (process.env.FRONTEND_URL || "http://localhost:5173")
        .split(",")[0]
        .trim(),
    ).origin;

    const logoutResponse = await fetch(`${BASE_URL}/api/auth/logout`, {
      method: "POST",
      headers: {
        Cookie: cookie,
        Origin: frontendOrigin,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({}),
    });

    if (logoutResponse.status !== 200) {
      const body = await logoutResponse.text();

      throw new Error(`Logout failed (${logoutResponse.status}): ${body}`);
    }

    console.log("LOGOUT PASSED");

    // 3. VERIFY DATABASE VERSION
    console.log("\n3. VERIFY TOKEN VERSION");

    const versionResult = await pool.query(
      `
        SELECT token_version
        FROM admin_users
        WHERE id = $1
      `,
      [ADMIN_ID],
    );

    const newVersion = Number(versionResult.rows[0].token_version);

    if (newVersion !== currentVersion + 1) {
      throw new Error("Token version was not incremented.");
    }

    console.log("TOKEN VERSION PASSED");
    console.log(`Old version: ${currentVersion}`);
    console.log(`New version: ${newVersion}`);

    // 4. TEST REVOKED TOKEN
    console.log("\n4. TEST REVOKED TOKEN");

    const revokedResponse = await fetch(`${BASE_URL}/api/admin/projects`, {
      method: "GET",
      headers: {
        Cookie: cookie,
      },
    });

    if (revokedResponse.status !== 401) {
      throw new Error(`Old token was not rejected: ${revokedResponse.status}`);
    }

    console.log("OLD TOKEN REJECTED PASSED");

    console.log("\nALL TOKEN REVOCATION TESTS PASSED!");
  } finally {
    await pool.end();
  }
}

main().catch((error: unknown) => {
  console.error("\nTOKEN REVOCATION TEST FAILED:");

  console.error(error instanceof Error ? error.message : error);

  process.exitCode = 1;
});
