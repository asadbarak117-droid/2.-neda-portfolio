import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";

import { pool } from "../config/database";
import { sendError } from "../utils/apiResponse";

const COOKIE_NAME = "portfolio_admin_token";

const clearAuthCookie = (res: Response): void => {
  res.clearCookie(COOKIE_NAME, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });
};

export const authenticateAdmin = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const token = req.cookies?.[COOKIE_NAME];

    if (!token) {
      sendError(res, "Authentication required.", 401);
      return;
    }

    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new Error("JWT_SECRET is not configured.");
    }

    let payload: JwtPayload;

    try {
      const verified = jwt.verify(token, secret, {
        algorithms: ["HS256"],
      });

      if (
        typeof verified === "string" ||
        !verified.sub ||
        !/^[1-9]\d*$/.test(verified.sub)
      ) {
        clearAuthCookie(res);
        sendError(res, "Invalid authentication token.", 401);
        return;
      }

      payload = verified;

      // Backward compatibility for existing version-0 test tokens
      const tokenVersion = payload.tokenVersion ?? 0;

      if (
        typeof tokenVersion !== "number" ||
        !Number.isSafeInteger(tokenVersion) ||
        tokenVersion < 0
      ) {
        clearAuthCookie(res);
        sendError(res, "Invalid authentication token.", 401);
        return;
      }
    } catch {
      clearAuthCookie(res);
      sendError(res, "Invalid or expired session.", 401);
      return;
    }

    // Read the current administrator and token version
    const result = await pool.query(
      `
        SELECT
          id,
          full_name,
          email,
          role,
          is_active,
          token_version
        FROM admin_users
        WHERE id = $1
        LIMIT 1
      `,
      [payload.sub],
    );

    const admin = result.rows[0];

    if (
      !admin ||
      !admin.is_active ||
      !["admin", "editor"].includes(admin.role)
    ) {
      clearAuthCookie(res);
      sendError(res, "Admin account is unavailable.", 401);
      return;
    }

    // Reject tokens issued before the latest logout
    const currentTokenVersion = Number(admin.token_version);
    const requestTokenVersion = payload.tokenVersion ?? 0;

    if (
      !Number.isSafeInteger(currentTokenVersion) ||
      currentTokenVersion !== requestTokenVersion
    ) {
      clearAuthCookie(res);
      sendError(res, "Session has been revoked.", 401);
      return;
    }

    // Attach authenticated admin to request
    req.admin = {
      id: String(admin.id),
      fullName: admin.full_name,
      email: admin.email,
      role: admin.role,
    };

    next();
  } catch (error) {
    next(error);
  }
};
