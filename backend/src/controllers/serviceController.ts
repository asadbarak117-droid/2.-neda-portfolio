import { Request, Response } from "express";

import { pool } from "../config/database";
import { sendSuccess, sendError } from "../utils/apiResponse";
import { asyncHandler } from "../utils/asyncHandler";

// Validate and normalize service ID
const getServiceId = (req: Request): string | null => {
  const rawId = req.params.id;
  const id = Array.isArray(rawId) ? rawId[0] : rawId;

  if (typeof id !== "string" || !/^[1-9]\d*$/.test(id)) {
    return null;
  }

  return id;
};

// Create a new service
export const createService = asyncHandler(
  async (req: Request, res: Response) => {
    const {
      title,
      description,
      iconUrl,
      sortOrder = 0,
      isVisible = true,
    } = req.body;

    const result = await pool.query(
      `
        INSERT INTO services (
          title,
          description,
          icon_url,
          sort_order,
          is_visible
        )
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *
      `,
      [title, description ?? null, iconUrl ?? null, sortOrder, isVisible],
    );

    sendSuccess(
      res,
      "Service created successfully.",
      {
        service: result.rows[0],
      },
      201,
    );
  },
);

// Get all services
export const getServices = asyncHandler(
  async (_req: Request, res: Response) => {
    const result = await pool.query(
      `
        SELECT *
        FROM services
        ORDER BY sort_order ASC, created_at DESC
      `,
    );

    sendSuccess(res, "Services retrieved successfully.", {
      total: result.rows.length,
      services: result.rows,
    });
  },
);

// Get one service by ID
export const getServiceById = asyncHandler(
  async (req: Request, res: Response) => {
    const id = getServiceId(req);

    if (!id) {
      return sendError(res, "Invalid service ID.", 400);
    }

    const result = await pool.query(
      `
        SELECT *
        FROM services
        WHERE id = $1
        LIMIT 1
      `,
      [id],
    );

    if (result.rows.length === 0) {
      return sendError(res, "Service not found.", 404);
    }

    sendSuccess(res, "Service retrieved successfully.", {
      service: result.rows[0],
    });
  },
);

// Update a service
export const updateService = asyncHandler(
  async (req: Request, res: Response) => {
    const id = getServiceId(req);

    if (!id) {
      return sendError(res, "Invalid service ID.", 400);
    }

    // Only approved database columns can be updated
    const fieldMap: Record<string, string> = {
      title: "title",
      description: "description",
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
        UPDATE services
        SET ${assignments.join(", ")}
        WHERE id = $1
        RETURNING *
      `,
      values,
    );

    if (result.rows.length === 0) {
      return sendError(res, "Service not found.", 404);
    }

    sendSuccess(res, "Service updated successfully.", {
      service: result.rows[0],
    });
  },
);

// Delete a service
export const deleteService = asyncHandler(
  async (req: Request, res: Response) => {
    const id = getServiceId(req);

    if (!id) {
      return sendError(res, "Invalid service ID.", 400);
    }

    const result = await pool.query(
      `
        DELETE FROM services
        WHERE id = $1
        RETURNING id, title
      `,
      [id],
    );

    if (result.rows.length === 0) {
      return sendError(res, "Service not found.", 404);
    }

    sendSuccess(res, "Service deleted successfully.", {
      deletedService: result.rows[0],
    });
  },
);
