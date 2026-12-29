import { Request, Response } from "express";
import { compare } from "bcryptjs";
import jwt from "jsonwebtoken";

import { pool } from "../config/database";
import { sendSuccess, sendError } from "../utils/apiResponse";
import { asyncHandler } from "../utils/asyncHandler";

const COOKIE_NAME = "portfolio_admin_token";

const getJwtSecret = (): string => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is not configured.");
  }

  return secret;
};

const clearAuthCookie = (res: Response): void => {
  res.clearCookie(COOKIE_NAME, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });
};

// Login Admin
export const loginAdmin = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;

  // Find administrator
  const result = await pool.query(
    `
        SELECT
          id,
          full_name,
          email,
          password_hash,
          role,
          is_active,
          token_version
        FROM admin_users
        WHERE email = $1
        LIMIT 1
      `,
    [email.toLowerCase()],
  );

  const admin = result.rows[0];

  if (!admin || !admin.is_active) {
    return sendError(res, "Invalid email or password.", 401);
  }

  // Verify password
  const passwordIsValid = await compare(password, admin.password_hash);

  if (!passwordIsValid) {
    return sendError(res, "Invalid email or password.", 401);
  }

  const tokenVersion = Number(admin.token_version);

  if (!Number.isSafeInteger(tokenVersion) || tokenVersion < 0) {
    throw new Error("Invalid administrator token version.");
  }

  // Create JWT with current token version
  const token = jwt.sign(
    {
      role: admin.role,
      tokenVersion,
    },
    getJwtSecret(),
    {
      subject: String(admin.id),
      expiresIn: "8h",
      algorithm: "HS256",
    },
  );

  // Update last login
  await pool.query(
    `
        UPDATE admin_users
        SET
          last_login_at = CURRENT_TIMESTAMP,
          updated_at = CURRENT_TIMESTAMP
        WHERE id = $1
      `,
    [admin.id],
  );

  // Store JWT in HTTP-only cookie
  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 8 * 60 * 60 * 1000,
    path: "/",
  });

  sendSuccess(res, "Login successful.", {
    admin: {
      id: admin.id,
      fullName: admin.full_name,
      email: admin.email,
      role: admin.role,
    },
  });
});

// Get Current Admin
export const getCurrentAdmin = asyncHandler(
  async (req: Request, res: Response) => {
    if (!req.admin) {
      return sendError(res, "Authentication required.", 401);
    }

    sendSuccess(res, "Admin information retrieved successfully.", {
      admin: req.admin,
    });
  },
);

// Logout Admin and revoke existing tokens
export const logoutAdmin = asyncHandler(async (req: Request, res: Response) => {
  if (!req.admin) {
    clearAuthCookie(res);

    return sendError(res, "Authentication required.", 401);
  }

  // Increment token version to revoke previous JWTs
  await pool.query(
    `
        UPDATE admin_users
        SET
          token_version = token_version + 1,
          updated_at = CURRENT_TIMESTAMP
        WHERE id = $1
      `,
    [req.admin.id],
  );

  // Clear browser cookie
  clearAuthCookie(res);

  sendSuccess(
    res,
    "Logout successful. All previous sessions have been revoked.",
  );
});
