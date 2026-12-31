import { Request, Response } from "express";

import { pool } from "../config/database";
import { sendSuccess, sendError } from "../utils/apiResponse";
import { asyncHandler } from "../utils/asyncHandler";

// Get all contact messages with pagination, filtering and search
export const getContactMessages = asyncHandler(
  async (req: Request, res: Response) => {
    const page = Number(req.query.page ?? 1);
    const limit = Number(req.query.limit ?? 20);
    const search =
      typeof req.query.search === "string" ? req.query.search.trim() : "";

    const status =
      typeof req.query.status === "string" ? req.query.status.trim() : "";

    if (
      !Number.isSafeInteger(page) ||
      page < 1 ||
      !Number.isSafeInteger(limit) ||
      limit < 1 ||
      limit > 100
    ) {
      return sendError(res, "Invalid pagination parameters.", 400);
    }

    const allowedStatuses = ["unread", "read", "replied", "archived"];

    if (status && !allowedStatuses.includes(status)) {
      return sendError(res, "Invalid contact message status.", 400);
    }

    const offset = (page - 1) * limit;

    if (!Number.isSafeInteger(offset)) {
      return sendError(res, "Invalid pagination offset.", 400);
    }

    const conditions: string[] = [];
    const values: (string | number)[] = [];

    if (status) {
      values.push(status);
      conditions.push(`status = $${values.length}`);
    }

    if (search) {
      values.push(`%${search}%`);
      conditions.push(
        `(name ILIKE $${values.length}
          OR email ILIKE $${values.length}
          OR subject ILIKE $${values.length})`,
      );
    }

    const whereClause =
      conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

    const countResult = await pool.query(
      `
        SELECT COUNT(*) AS total
        FROM contact_messages
        ${whereClause}
      `,
      values,
    );

    const unreadResult = await pool.query(
      `
        SELECT COUNT(*) AS total
        FROM contact_messages
        WHERE status = 'unread'
      `,
    );

    const messagesResult = await pool.query(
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
        ${whereClause}
        ORDER BY created_at DESC, id DESC
        LIMIT $${values.length + 1}
        OFFSET $${values.length + 2}
      `,
      [...values, limit, offset],
    );

    const total = Number(countResult.rows[0].total);
    const unreadCount = Number(unreadResult.rows[0].total);

    sendSuccess(res, "Contact messages retrieved successfully.", {
      messages: messagesResult.rows,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
      unreadCount,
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
