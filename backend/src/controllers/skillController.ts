import { Request, Response } from "express";

import { pool } from "../config/database";
import { sendSuccess, sendError } from "../utils/apiResponse";
import { asyncHandler } from "../utils/asyncHandler";

// Validate and normalize skill ID
const getSkillId = (req: Request): string | null => {
  const rawId = req.params.id;
  const id = Array.isArray(rawId) ? rawId[0] : rawId;

  if (typeof id !== "string" || !/^[1-9]\d*$/.test(id)) {
    return null;
  }

  return id;
};

// Create a new skill
export const createSkill = asyncHandler(async (req: Request, res: Response) => {
  const {
    name,
    category,
    proficiency,
    iconUrl,
    sortOrder = 0,
    isVisible = true,
  } = req.body;

  const result = await pool.query(
    `
        INSERT INTO skills (
          name,
          category,
          proficiency,
          icon_url,
          sort_order,
          is_visible
        )
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *
      `,
    [
      name,
      category ?? null,
      proficiency ?? null,
      iconUrl ?? null,
      sortOrder,
      isVisible,
    ],
  );

  sendSuccess(
    res,
    "Skill created successfully.",
    { skill: result.rows[0] },
    201,
  );
});

// Get all skills
export const getSkills = asyncHandler(async (_req: Request, res: Response) => {
  const result = await pool.query(
    `
        SELECT *
        FROM skills
        ORDER BY sort_order ASC, name ASC
      `,
  );

  sendSuccess(res, "Skills retrieved successfully.", {
    total: result.rows.length,
    skills: result.rows,
  });
});

// Get one skill by ID
export const getSkillById = asyncHandler(
  async (req: Request, res: Response) => {
    const id = getSkillId(req);

    if (!id) {
      return sendError(res, "Invalid skill ID.", 400);
    }

    const result = await pool.query(
      `
        SELECT *
        FROM skills
        WHERE id = $1
        LIMIT 1
      `,
      [id],
    );

    if (result.rows.length === 0) {
      return sendError(res, "Skill not found.", 404);
    }

    sendSuccess(res, "Skill retrieved successfully.", {
      skill: result.rows[0],
    });
  },
);

// Update a skill
export const updateSkill = asyncHandler(async (req: Request, res: Response) => {
  const id = getSkillId(req);

  if (!id) {
    return sendError(res, "Invalid skill ID.", 400);
  }

  // Only approved fields can be updated
  const fieldMap: Record<string, string> = {
    name: "name",
    category: "category",
    proficiency: "proficiency",
    iconUrl: "icon_url",
    sortOrder: "sort_order",
    isVisible: "is_visible",
  };

  const values: unknown[] = [id];
  const assignments: string[] = [];

  for (const [key, value] of Object.entries(req.body)) {
    const column = fieldMap[key];

    if (!column) {
      continue;
    }

    values.push(value);
    assignments.push(`${column} = $${values.length}`);
  }

  if (assignments.length === 0) {
    return sendError(res, "No valid fields provided for update.", 400);
  }

  assignments.push("updated_at = CURRENT_TIMESTAMP");

  const result = await pool.query(
    `
        UPDATE skills
        SET ${assignments.join(", ")}
        WHERE id = $1
        RETURNING *
      `,
    values,
  );

  if (result.rows.length === 0) {
    return sendError(res, "Skill not found.", 404);
  }

  sendSuccess(res, "Skill updated successfully.", { skill: result.rows[0] });
});

// Delete a skill
export const deleteSkill = asyncHandler(async (req: Request, res: Response) => {
  const id = getSkillId(req);

  if (!id) {
    return sendError(res, "Invalid skill ID.", 400);
  }

  const result = await pool.query(
    `
        DELETE FROM skills
        WHERE id = $1
        RETURNING id, name
      `,
    [id],
  );

  if (result.rows.length === 0) {
    return sendError(res, "Skill not found.", 404);
  }

  sendSuccess(res, "Skill deleted successfully.", {
    deletedSkill: result.rows[0],
  });
});
