import { Request, Response, NextFunction } from "express";

import { sendError } from "../utils/apiResponse";

const SAFE_METHODS = ["GET", "HEAD", "OPTIONS"];

export const verifyOrigin = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  // Allow safe HTTP methods
  if (SAFE_METHODS.includes(req.method)) {
    next();
    return;
  }

  // Read trusted frontend origins
  const configuredOrigins = process.env.FRONTEND_URL || "http://localhost:5173";

  const allowedOrigins = configuredOrigins
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean)
    .map((origin) => {
      try {
        return new URL(origin).origin;
      } catch {
        return null;
      }
    })
    .filter((origin): origin is string => origin !== null);

  if (allowedOrigins.length === 0) {
    sendError(res, "Trusted origin configuration is invalid.", 500);
    return;
  }

  const origin = req.get("origin");
  const referer = req.get("referer");

  // Require origin in production
  if (!origin && !referer) {
    if (process.env.NODE_ENV === "production") {
      sendError(res, "Request origin is required.", 403);
      return;
    }

    next();
    return;
  }

  const requestSource = origin || referer;

  let requestOrigin: string;

  try {
    requestOrigin = new URL(requestSource!).origin;
  } catch {
    sendError(res, "Invalid request origin.", 403);
    return;
  }

  if (!allowedOrigins.includes(requestOrigin)) {
    sendError(res, "Request origin is not allowed.", 403);
    return;
  }

  next();
};
