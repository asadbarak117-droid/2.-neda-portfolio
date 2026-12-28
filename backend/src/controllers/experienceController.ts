import { Request, Response } from "express";

import { pool } from "../config/database";
import { sendSuccess, sendError } from "../utils/apiResponse";
import { asyncHandler } from "../utils/asyncHandler";

// Validate and normalize experience ID
const getExperienceId = (req: Request): string | null => {
  const rawId = req.params.id;
  const id = Array.isArray(rawId) ? rawId[0] : rawId;

  if (typeof id !== "string" || !/^[1-9]\d*$/.test(id)) {
    return null;
  }

  return id;
};

// Create a new experience record
export const createExperience = asyncHandler(
  async (req: Request, res: Response) => {
    const {
      company,
      jobTitle,
      employmentType,
      description,
      startDate,
      endDate,
      isCurrent = false,
      sortOrder = 0,
    } = req.body;

    const result = await pool.query(
      `
        INSERT INTO experience (
          company,
          job_title,
          employment_type,
          description,
          start_date,
          end_date,
          is_current,
          sort_order
        )
        VALUES (
          $1::varchar(200),
          $2::varchar(200),
          $3::varchar(50),
          $4::text,
          $5::date,
          $6::date,
          $7::boolean,
          $8::integer
        )
        RETURNING *
      `,
      [
        company,
        jobTitle,
        employmentType ?? null,
        description ?? null,
        startDate ?? null,
        endDate ?? null,
        isCurrent,
        sortOrder,
      ],
    );

    sendSuccess(
      res,
      "Experience record created successfully.",
      { experience: result.rows[0] },
      201,
    );
  },
);

// Get all experience records
export const getExperiences = asyncHandler(
  async (_req: Request, res: Response) => {
    const result = await pool.query(
      `
        SELECT *
        FROM experience
        ORDER BY
          sort_order ASC,
          start_date DESC NULLS LAST,
          id DESC
      `,
    );

    sendSuccess(res, "Experience records retrieved successfully.", {
      total: result.rows.length,
      experiences: result.rows,
    });
  },
);

// Get one experience record by ID
export const getExperienceById = asyncHandler(
  async (req: Request, res: Response) => {
    const id = getExperienceId(req);

    if (!id) {
      return sendError(res, "Invalid experience ID.", 400);
    }

    const result = await pool.query(
      `
        SELECT *
        FROM experience
        WHERE id = $1
        LIMIT 1
      `,
      [id],
    );

    if (result.rows.length === 0) {
      return sendError(res, "Experience record not found.", 404);
    }

    sendSuccess(res, "Experience record retrieved successfully.", {
      experience: result.rows[0],
    });
  },
);

// Update an experience record
export const updateExperience = asyncHandler(
  async (req: Request, res: Response) => {
    const id = getExperienceId(req);

    if (!id) {
      return sendError(res, "Invalid experience ID.", 400);
    }

    // Only approved fields can be updated
    const fieldMap: Record<string, { column: string; cast: string }> = {
      company: {
        column: "company",
        cast: "varchar(200)",
      },
      jobTitle: {
        column: "job_title",
        cast: "varchar(200)",
      },
      employmentType: {
        column: "employment_type",
        cast: "varchar(50)",
      },
      description: {
        column: "description",
        cast: "text",
      },
      startDate: {
        column: "start_date",
        cast: "date",
      },
      endDate: {
        column: "end_date",
        cast: "date",
      },
      isCurrent: {
        column: "is_current",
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

      const parameter = `$${values.length}`;

      assignments.push(`${field.column} = ${parameter}::${field.cast}`);
    }

    if (assignments.length === 0) {
      return sendError(res, "No valid fields provided for update.", 400);
    }

    assignments.push("updated_at = CURRENT_TIMESTAMP");

    const result = await pool.query(
      `
        UPDATE experience
        SET ${assignments.join(", ")}
        WHERE id = $1
        RETURNING *
      `,
      values,
    );

    if (result.rows.length === 0) {
      return sendError(res, "Experience record not found.", 404);
    }

    sendSuccess(res, "Experience record updated successfully.", {
      experience: result.rows[0],
    });
  },
);

// Delete an experience record
export const deleteExperience = asyncHandler(
  async (req: Request, res: Response) => {
    const id = getExperienceId(req);

    if (!id) {
      return sendError(res, "Invalid experience ID.", 400);
    }

    const result = await pool.query(
      `
        DELETE FROM experience
        WHERE id = $1
        RETURNING id, company, job_title
      `,
      [id],
    );

    if (result.rows.length === 0) {
      return sendError(res, "Experience record not found.", 404);
    }

    sendSuccess(res, "Experience record deleted successfully.", {
      deletedExperience: result.rows[0],
    });
  },
);
