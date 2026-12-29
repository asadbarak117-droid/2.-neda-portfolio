import { Request, Response } from "express";

import { pool } from "../config/database";
import { sendSuccess, sendError } from "../utils/apiResponse";
import { asyncHandler } from "../utils/asyncHandler";

// Validate and normalize social link ID
const getSocialLinkId = (req: Request): string | null => {
  const rawId = req.params.id;
  const id = Array.isArray(rawId) ? rawId[0] : rawId;

  if (typeof id !== "string" || !/^[1-9]\d*$/.test(id)) {
    return null;
  }

  return id;
};

// Create a new social link
export const createSocialLink = asyncHandler(
  async (req: Request, res: Response) => {
    const {
      platform,
      label,
      url,
      iconName,
      sortOrder = 0,
      isVisible = true,
    } = req.body;

    const result = await pool.query(
      `
        INSERT INTO social_links (
          platform,
          label,
          url,
          icon_name,
          sort_order,
          is_visible
        )
        VALUES (
          $1::varchar(100),
          $2::varchar(150),
          $3::text,
          $4::varchar(100),
          $5::integer,
          $6::boolean
        )
        RETURNING *
      `,
      [platform, label ?? null, url, iconName ?? null, sortOrder, isVisible],
    );

    sendSuccess(
      res,
      "Social link created successfully.",
      { socialLink: result.rows[0] },
      201,
    );
  },
);

// Get all social links
export const getSocialLinks = asyncHandler(
  async (_req: Request, res: Response) => {
    const result = await pool.query(
      `
        SELECT *
        FROM social_links
        ORDER BY sort_order ASC, id ASC
      `,
    );

    sendSuccess(res, "Social links retrieved successfully.", {
      total: result.rows.length,
      socialLinks: result.rows,
    });
  },
);

// Get one social link by ID
export const getSocialLinkById = asyncHandler(
  async (req: Request, res: Response) => {
    const id = getSocialLinkId(req);

    if (!id) {
      return sendError(res, "Invalid social link ID.", 400);
    }

    const result = await pool.query(
      `
        SELECT *
        FROM social_links
        WHERE id = $1
        LIMIT 1
      `,
      [id],
    );

    if (result.rows.length === 0) {
      return sendError(res, "Social link not found.", 404);
    }

    sendSuccess(res, "Social link retrieved successfully.", {
      socialLink: result.rows[0],
    });
  },
);

// Update a social link
export const updateSocialLink = asyncHandler(
  async (req: Request, res: Response) => {
    const id = getSocialLinkId(req);

    if (!id) {
      return sendError(res, "Invalid social link ID.", 400);
    }

    // Only approved database columns can be updated
    const fieldMap: Record<string, { column: string; cast: string }> = {
      platform: {
        column: "platform",
        cast: "varchar(100)",
      },
      label: {
        column: "label",
        cast: "varchar(150)",
      },
      url: {
        column: "url",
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

    // The social_links table does not have updated_at
    const result = await pool.query(
      `
        UPDATE social_links
        SET ${assignments.join(", ")}
        WHERE id = $1
        RETURNING *
      `,
      values,
    );

    if (result.rows.length === 0) {
      return sendError(res, "Social link not found.", 404);
    }

    sendSuccess(res, "Social link updated successfully.", {
      socialLink: result.rows[0],
    });
  },
);

// Delete a social link
export const deleteSocialLink = asyncHandler(
  async (req: Request, res: Response) => {
    const id = getSocialLinkId(req);

    if (!id) {
      return sendError(res, "Invalid social link ID.", 400);
    }

    const result = await pool.query(
      `
        DELETE FROM social_links
        WHERE id = $1
        RETURNING id, platform, label
      `,
      [id],
    );

    if (result.rows.length === 0) {
      return sendError(res, "Social link not found.", 404);
    }

    sendSuccess(res, "Social link deleted successfully.", {
      deletedSocialLink: result.rows[0],
    });
  },
);
