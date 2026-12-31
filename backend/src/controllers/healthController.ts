import { Request, Response } from "express";
import { pool } from "../config/database";
import { asyncHandler } from "../utils/asyncHandler";

export const getHealth = asyncHandler(async (_req: Request, res: Response) => {
  try {
    const result = await pool.query("SELECT current_database() AS database");

    return res.status(200).json({
      success: true,
      message: "Portfolio Backend and Database are running successfully!",
      data: {
        database: result.rows[0]?.database,
        status: "connected",
      },
    });
  } catch (error) {
    console.error("Health database check failed:", error);

    return res.status(503).json({
      success: false,
      message: "Backend is running, but database is not responding.",
      data: {
        status: "disconnected",
      },
    });
  }
});
