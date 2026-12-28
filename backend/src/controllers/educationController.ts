import { Request, Response } from "express";

import { pool } from "../config/database";
import { sendSuccess, sendError } from "../utils/apiResponse";
import { asyncHandler } from "../utils/asyncHandler";

// Validate and normalize education ID
const getEducationId = (req: Request): string | null => {
  const rawId = req.params.id;

  const id = Array.isArray(rawId) ? rawId[0] : rawId;

  if (typeof id !== "string" || !/^[1-9]\d*$/.test(id)) {
    return null;
  }

  return id;
};

// Create education record
export const createEducation = asyncHandler(
  async (req: Request, res: Response) => {
    const {
      institution,
      qualification,
      fieldOfStudy,
      description,
      startDate,
      endDate,
      isCurrent = false,
      sortOrder = 0,
    } = req.body;

    const result = await pool.query(
      `
        INSERT INTO education (
          institution,
          qualification,
          field_of_study,
          description,
          start_date,
          end_date,
          is_current,
          sort_order
        )
        VALUES (
          $1::varchar(200),
          $2::varchar(200),
          $3::varchar(200),
          $4::text,
          $5::date,
          $6::date,
          $7::boolean,
          $8::integer
        )
        RETURNING *
      `,
      [
        institution,
        qualification ?? null,
        fieldOfStudy ?? null,
        description ?? null,
        startDate ?? null,
        endDate ?? null,
        isCurrent,
        sortOrder,
      ],
    );

    sendSuccess(
      res,
      "Education record created successfully.",
      {
        education: result.rows[0],
      },
      201,
    );
  },
);

// Get all education records
export const getEducation = asyncHandler(
  async (_req: Request, res: Response) => {
    const result = await pool.query(
      `
        SELECT *
        FROM education
        ORDER BY sort_order ASC, start_date DESC NULLS LAST, id DESC
      `,
    );

    sendSuccess(res, "Education records retrieved successfully.", {
      total: result.rows.length,
      education: result.rows,
    });
  },
);

// Get one education record by ID
export const getEducationById = asyncHandler(
  async (req: Request, res: Response) => {
    const id = getEducationId(req);

    if (!id) {
      return sendError(res, "Invalid education ID.", 400);
    }

    const result = await pool.query(
      `
        SELECT *
        FROM education
        WHERE id = $1
        LIMIT 1
      `,
      [id],
    );

    if (result.rows.length === 0) {
      return sendError(res, "Education record not found.", 404);
    }

    sendSuccess(res, "Education record retrieved successfully.", {
      education: result.rows[0],
    });
  },
);

// Update education record
export const updateEducation = asyncHandler(
  async (req: Request, res: Response) => {
    const id = getEducationId(req);

    if (!id) {
      return sendError(res, "Invalid education ID.", 400);
    }

    // Approved database columns only
    const fieldMap: Record<string, string> = {
      institution: "institution",
      qualification: "qualification",
      fieldOfStudy: "field_of_study",
      description: "description",
      startDate: "start_date",
      endDate: "end_date",
      isCurrent: "is_current",
      sortOrder: "sort_order",
    };

    const values: unknown[] = [id];
    const assignments: string[] = [];

    for (const [key, value] of Object.entries(req.body)) {
      const column = fieldMap[key];

      if (!column) {
        continue;
      }

      const parameter = `$${values.length + 1}`;

      let expression = parameter;

      if (key === "startDate" || key === "endDate") {
        expression += "::date";
      } else if (key === "isCurrent") {
        expression += "::boolean";
      } else if (key === "sortOrder") {
        expression += "::integer";
      }

      values.push(value);
      assignments.push(`${column} = ${expression}`);
    }

    if (assignments.length === 0) {
      return sendError(res, "No valid fields provided for update.", 400);
    }

    assignments.push("updated_at = CURRENT_TIMESTAMP");

    const result = await pool.query(
      `
        UPDATE education
        SET ${assignments.join(", ")}
        WHERE id = $1
        RETURNING *
      `,
      values,
    );

    if (result.rows.length === 0) {
      return sendError(res, "Education record not found.", 404);
    }

    sendSuccess(res, "Education record updated successfully.", {
      education: result.rows[0],
    });
  },
);

// Delete education record
export const deleteEducation = asyncHandler(
  async (req: Request, res: Response) => {
    const id = getEducationId(req);

    if (!id) {
      return sendError(res, "Invalid education ID.", 400);
    }

    const result = await pool.query(
      `
        DELETE FROM education
        WHERE id = $1
        RETURNING id, institution, qualification
      `,
      [id],
    );

    if (result.rows.length === 0) {
      return sendError(res, "Education record not found.", 404);
    }

    sendSuccess(res, "Education record deleted successfully.", {
      deletedEducation: result.rows[0],
    });
  },
);
