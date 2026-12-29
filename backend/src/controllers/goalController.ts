import { Request, Response } from "express";

import { pool } from "../config/database";
import { sendSuccess, sendError } from "../utils/apiResponse";
import { asyncHandler } from "../utils/asyncHandler";

// Validate and normalize goal ID
const getGoalId = (req: Request): string | null => {
  const rawId = req.params.id;
  const id = Array.isArray(rawId) ? rawId[0] : rawId;

  if (typeof id !== "string" || !/^[1-9]\d*$/.test(id)) {
    return null;
  }

  return id;
};

// Create a new goal
export const createGoal = asyncHandler(async (req: Request, res: Response) => {
  const {
    title,
    description,
    status = "planned",
    isPublic = true,
    sortOrder = 0,
  } = req.body;

  const result = await pool.query(
    `
        INSERT INTO goals (
          title,
          description,
          status,
          is_public,
          sort_order
        )
        VALUES (
          $1::varchar(200),
          $2::text,
          $3::varchar(30),
          $4::boolean,
          $5::integer
        )
        RETURNING *
      `,
    [title, description ?? null, status, isPublic, sortOrder],
  );

  sendSuccess(res, "Goal created successfully.", { goal: result.rows[0] }, 201);
});

// Get all goals
export const getGoals = asyncHandler(async (_req: Request, res: Response) => {
  const result = await pool.query(
    `
        SELECT *
        FROM goals
        ORDER BY sort_order ASC, created_at DESC
      `,
  );

  sendSuccess(res, "Goals retrieved successfully.", {
    total: result.rows.length,
    goals: result.rows,
  });
});

// Get one goal by ID
export const getGoalById = asyncHandler(async (req: Request, res: Response) => {
  const id = getGoalId(req);

  if (!id) {
    return sendError(res, "Invalid goal ID.", 400);
  }

  const result = await pool.query(
    `
        SELECT *
        FROM goals
        WHERE id = $1
        LIMIT 1
      `,
    [id],
  );

  if (result.rows.length === 0) {
    return sendError(res, "Goal not found.", 404);
  }

  sendSuccess(res, "Goal retrieved successfully.", { goal: result.rows[0] });
});

// Update a goal
export const updateGoal = asyncHandler(async (req: Request, res: Response) => {
  const id = getGoalId(req);

  if (!id) {
    return sendError(res, "Invalid goal ID.", 400);
  }

  // Only approved database columns can be updated
  const fieldMap: Record<string, { column: string; cast: string }> = {
    title: {
      column: "title",
      cast: "varchar(200)",
    },
    description: {
      column: "description",
      cast: "text",
    },
    status: {
      column: "status",
      cast: "varchar(30)",
    },
    isPublic: {
      column: "is_public",
      cast: "boolean",
    },
    sortOrder: {
      column: "sort_order",
      cast: "integer",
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

  assignments.push("updated_at = CURRENT_TIMESTAMP");

  const result = await pool.query(
    `
        UPDATE goals
        SET ${assignments.join(", ")}
        WHERE id = $1
        RETURNING *
      `,
    values,
  );

  if (result.rows.length === 0) {
    return sendError(res, "Goal not found.", 404);
  }

  sendSuccess(res, "Goal updated successfully.", { goal: result.rows[0] });
});

// Delete a goal
export const deleteGoal = asyncHandler(async (req: Request, res: Response) => {
  const id = getGoalId(req);

  if (!id) {
    return sendError(res, "Invalid goal ID.", 400);
  }

  const result = await pool.query(
    `
        DELETE FROM goals
        WHERE id = $1
        RETURNING id, title
      `,
    [id],
  );

  if (result.rows.length === 0) {
    return sendError(res, "Goal not found.", 404);
  }

  sendSuccess(res, "Goal deleted successfully.", {
    deletedGoal: result.rows[0],
  });
});
