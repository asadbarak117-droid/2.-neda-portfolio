import { Request, Response } from "express";

import { pool } from "../config/database";
import { sendSuccess, sendError } from "../utils/apiResponse";
import { asyncHandler } from "../utils/asyncHandler";

// Get website settings
export const getSiteSettings = asyncHandler(
  async (_req: Request, res: Response) => {
    const result = await pool.query(
      `
        SELECT *
        FROM site_settings
        WHERE id = 1
        LIMIT 1
      `,
    );

    if (result.rows.length === 0) {
      return sendError(res, "Website settings have not been initialized.", 404);
    }

    sendSuccess(res, "Website settings retrieved successfully.", {
      settings: result.rows[0],
    });
  },
);

// Update website settings
export const updateSiteSettings = asyncHandler(
  async (req: Request, res: Response) => {
    // Only approved database columns can be updated
    const fieldMap: Record<
      string,
      { column: string; cast: string; isJson?: boolean }
    > = {
      siteName: {
        column: "site_name",
        cast: "varchar(150)",
      },
      tagline: {
        column: "tagline",
        cast: "varchar(255)",
      },
      logoUrl: {
        column: "logo_url",
        cast: "text",
      },
      faviconUrl: {
        column: "favicon_url",
        cast: "text",
      },
      contactEmail: {
        column: "contact_email",
        cast: "varchar(255)",
      },
      themeSettings: {
        column: "theme_settings",
        cast: "jsonb",
        isJson: true,
      },
      seoDefaults: {
        column: "seo_defaults",
        cast: "jsonb",
        isJson: true,
      },
    };

    const values: unknown[] = [];
    const assignments: string[] = [];

    for (const [key, value] of Object.entries(req.body)) {
      const field = fieldMap[key];

      if (!field) {
        continue;
      }

      const parameterValue = field.isJson ? JSON.stringify(value) : value;

      values.push(parameterValue);

      assignments.push(`${field.column} = $${values.length}::${field.cast}`);
    }

    if (assignments.length === 0) {
      return sendError(res, "No valid settings provided for update.", 400);
    }

    assignments.push("updated_at = CURRENT_TIMESTAMP");

    const result = await pool.query(
      `
        UPDATE site_settings
        SET ${assignments.join(", ")}
        WHERE id = 1
        RETURNING *
      `,
      values,
    );

    if (result.rows.length === 0) {
      return sendError(res, "Website settings have not been initialized.", 404);
    }

    sendSuccess(res, "Website settings updated successfully.", {
      settings: result.rows[0],
    });
  },
);
