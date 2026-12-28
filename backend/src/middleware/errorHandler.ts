import { Request, Response, NextFunction } from "express";

interface AppError extends Error {
  statusCode?: number;
  code?: string;
  detail?: string;
  hint?: string;
  constraint?: string;
  table?: string;
  column?: string;
}

export const errorHandler = (
  error: AppError,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  const statusCode = error.statusCode ?? 500;
  const isDevelopment = process.env.NODE_ENV === "development";

  console.error("\n========== BACKEND ERROR ==========");
  console.error(error);
  console.error("===================================\n");

  res.status(statusCode).json({
    success: false,
    message: statusCode >= 500 ? "Internal Server Error" : error.message,
    ...(isDevelopment && {
      debug: {
        error: error.message,
        code: error.code,
        detail: error.detail,
        hint: error.hint,
        constraint: error.constraint,
        table: error.table,
        column: error.column,
      },
    }),
  });
};
