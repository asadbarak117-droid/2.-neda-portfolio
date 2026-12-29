import { Request, Response } from "express";

import { pool } from "../config/database";
import { sendSuccess, sendError } from "../utils/apiResponse";
import { asyncHandler } from "../utils/asyncHandler";

// Validate and normalize interest ID
const getInterestId = (req: Request): string | null => {
  const rawId = req.params.id;
  const id = Array.isArray(rawId) ? rawId[0] : rawId;

  if (typeof id !== "string" || !/^[1-9]\d*$/.test(id)) {
    return null;
  }

  return id;
};

// Create a new interest
export const createInterest = asyncHandler(
  async (req: Request, res: Response) => {
    const {
      title,
      description,
      iconName,
      sortOrder = 0,
      isVisible = true,
    } = req.body;

    const result = await pool.query(
      `
        INSERT INTO interests (
          title,
          description,
          icon_name,
          sort_order,
          is_visible
        )
        VALUES (
          $1::varchar(150),
          $2::text,
          $3::varchar(100),
          $4::integer,
          $5::boolean
        )
        RETURNING *
      `,
      [title, description ?? null, iconName ?? null, sortOrder, isVisible],
    );

    sendSuccess(
      res,
      "Interest created successfully.",
      { interest: result.rows[0] },
      201,
    );
  },
);

// Get all interests
export const getInterests = asyncHandler(
  async (_req: Request, res: Response) => {
    const result = await pool.query(
      `
        SELECT *
        FROM interests
        ORDER BY sort_order ASC, id ASC
      `,
    );

    sendSuccess(res, "Interests retrieved successfully.", {
      total: result.rows.length,
      interests: result.rows,
    });
  },
);

// Get one interest by ID
export const getInterestById = asyncHandler(
  async (req: Request, res: Response) => {
    const id = getInterestId(req);

    if (!id) {
      return sendError(res, "Invalid interest ID.", 400);
    }

    const result = await pool.query(
      `
        SELECT *
        FROM interests
        WHERE id = $1
        LIMIT 1
      `,
      [id],
    );

    if (result.rows.length === 0) {
      return sendError(res, "Interest not found.", 404);
    }

    sendSuccess(res, "Interest retrieved successfully.", {
      interest: result.rows[0],
    });
  },
);

// Update an interest
export const updateInterest = asyncHandler(
  async (req: Request, res: Response) => {
    const id = getInterestId(req);

    if (!id) {
      return sendError(res, "Invalid interest ID.", 400);
    }

    // Only approved database columns can be updated
    const fieldMap: Record<string, { column: string; cast: string }> = {
      title: {
        column: "title",
        cast: "varchar(150)",
      },
      description: {
        column: "description",
        cast: "text",
      },
      iconName: {
        column: "icon_name",
        cast: "varchar(100)",
      },
      sortOrder: {
        column: "sort_order",
        cast: "integer",
      },
      isVisible: {
        column: "is_visible",
        cast: "boolean",
      },
    };

    const values: unknown[] = [id];
    const assignments: string[] = [];

    for (const [key, value] of Object.entries(req.body)) {
      const field = fieldMap[key];

      if (!field) {
        continue;
      }

      values.push(value);

      assignments.push(`${field.column} = $${values.length}::${field.cast}`);
    }

    if (assignments.length === 0) {
      return sendError(res, "No valid fields provided for update.", 400);
    }

    const result = await pool.query(
      `
        UPDATE interests
        SET ${assignments.join(", ")}
        WHERE id = $1
        RETURNING *
      `,
      values,
    );

    if (result.rows.length === 0) {
      return sendError(res, "Interest not found.", 404);
    }

    sendSuccess(res, "Interest updated successfully.", {
      interest: result.rows[0],
    });
  },
);

// Delete an interest
export const deleteInterest = asyncHandler(
  async (req: Request, res: Response) => {
    const id = getInterestId(req);

    if (!id) {
      return sendError(res, "Invalid interest ID.", 400);
    }

    const result = await pool.query(
      `
        DELETE FROM interests
        WHERE id = $1
        RETURNING id, title
      `,
      [id],
    );

    if (result.rows.length === 0) {
      return sendError(res, "Interest not found.", 404);
    }

    sendSuccess(res, "Interest deleted successfully.", {
      deletedInterest: result.rows[0],
    });
  },
);
