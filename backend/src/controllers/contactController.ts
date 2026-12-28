import { Request, Response } from "express";

import { pool } from "../config/database";
import { sendSuccess } from "../utils/apiResponse";
import { asyncHandler } from "../utils/asyncHandler";

export const createContactMessage = asyncHandler(
  async (req: Request, res: Response) => {
    const { name, email, subject, message } = req.body;

    // Save contact message using a parameterized SQL query
    const result = await pool.query(
      `
        INSERT INTO contact_messages (
          name,
          email,
          subject,
          message
        )
        VALUES ($1, $2, $3, $4)
        RETURNING
          id,
          name,
          email,
          subject,
          status,
          created_at
      `,
      [name, email, subject, message],
    );

    // Return the saved message
    sendSuccess(
      res,
      "Your message has been saved successfully.",
      result.rows[0],
      201,
    );
  },
);
