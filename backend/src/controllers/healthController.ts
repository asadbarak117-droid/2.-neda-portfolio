import { pool } from "../config/database";
import { sendSuccess } from "../utils/apiResponse";
import { asyncHandler } from "../utils/asyncHandler";

export const getHealth = asyncHandler(async (_req, res) => {
  // Test the database connection
  const result = await pool.query("SELECT current_database() AS database");

  // Return backend and database status
  sendSuccess(res, "Portfolio Backend and Database are running successfully!", {
    database: result.rows[0].database,
    status: "connected",
  });
});
