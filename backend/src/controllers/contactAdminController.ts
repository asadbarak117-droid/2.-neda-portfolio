import { Request, Response } from "express";

import { pool } from "../config/database";
import { sendSuccess, sendError } from "../utils/apiResponse";
import { asyncHandler } from "../utils/asyncHandler";

// Get all contact messages
export const getContactMessages = asyncHandler(
  async (_req: Request, res: Response) => {
    const result = await pool.query(
      `
        SELECT
          id,
          name,
          email,
          subject,
          message,
          status,
          read_at,
          replied_at,
          created_at
        FROM contact_messages
        ORDER BY created_at DESC
        LIMIT 100
      `,
    );

    sendSuccess(res, "Contact messages retrieved successfully.", {
      total: result.rows.length,
      messages: result.rows,
    });
  },
);

// Get one contact message by ID
export const getContactMessageById = asyncHandler(
  async (req: Request, res: Response) => {
    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id) || id <= 0) {
      return sendError(res, "Invalid message ID.", 400);
    }

    const result = await pool.query(
      `
        SELECT
          id,
          name,
          email,
          subject,
          message,
          status,
          read_at,
          replied_at,
          created_at
        FROM contact_messages
        WHERE id = $1
        LIMIT 1
      `,
      [id],
    );

    if (result.rows.length === 0) {
      return sendError(res, "Contact message not found.", 404);
    }

    sendSuccess(res, "Contact message retrieved successfully.", {
      message: result.rows[0],
    });
  },
);

// Mark message as read
export const markContactMessageAsRead = asyncHandler(
  async (req: Request, res: Response) => {
    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id) || id <= 0) {
      return sendError(res, "Invalid message ID.", 400);
    }

    const result = await pool.query(
      `
        UPDATE contact_messages
        SET
          status = CASE
            WHEN status = 'unread' THEN 'read'
            ELSE status
          END,
          read_at = COALESCE(read_at, CURRENT_TIMESTAMP)
        WHERE id = $1
        RETURNING id, status, read_at
      `,
      [id],
    );

    if (result.rows.length === 0) {
      return sendError(res, "Contact message not found.", 404);
    }

    sendSuccess(res, "Contact message marked as read.", {
      message: result.rows[0],
    });
  },
);

// Archive contact message
export const archiveContactMessage = asyncHandler(
  async (req: Request, res: Response) => {
    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id) || id <= 0) {
      return sendError(res, "Invalid message ID.", 400);
    }

    const result = await pool.query(
      `
        UPDATE contact_messages
        SET
          status = 'archived',
          read_at = COALESCE(read_at, CURRENT_TIMESTAMP)
        WHERE id = $1
        RETURNING id, status, read_at
      `,
      [id],
    );

    if (result.rows.length === 0) {
      return sendError(res, "Contact message not found.", 404);
    }

    sendSuccess(res, "Contact message archived successfully.", {
      message: result.rows[0],
    });
  },
);

// Delete contact message
export const deleteContactMessage = asyncHandler(
  async (req: Request, res: Response) => {
    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id) || id <= 0) {
      return sendError(res, "Invalid message ID.", 400);
    }

    const result = await pool.query(
      `
        DELETE FROM contact_messages
        WHERE id = $1
        RETURNING id
      `,
      [id],
    );

    if (result.rows.length === 0) {
      return sendError(res, "Contact message not found.", 404);
    }

    sendSuccess(res, "Contact message deleted successfully.", {
      deletedId: result.rows[0].id,
    });
  },
);
