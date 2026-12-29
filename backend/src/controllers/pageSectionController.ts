import { Request, Response } from "express";

import { pool } from "../config/database";
import { sendSuccess, sendError } from "../utils/apiResponse";
import { asyncHandler } from "../utils/asyncHandler";

// Validate and normalize page section ID
const getPageSectionId = (req: Request): string | null => {
  const rawId = req.params.id;
  const id = Array.isArray(rawId) ? rawId[0] : rawId;

  if (typeof id !== "string" || !/^[1-9]\d*$/.test(id)) {
    return null;
  }

  return id;
};

// Database error mapping
const handlePageSectionError = (error: unknown, res: Response): boolean => {
  const dbError = error as {
    code?: string;
    constraint?: string;
  };

  if (
    dbError.code === "23503" &&
    dbError.constraint === "page_sections_page_id_fkey"
  ) {
    sendError(res, "The specified page does not exist.", 404);

    return true;
  }

  if (
    dbError.code === "23505" &&
    dbError.constraint === "page_sections_page_id_section_key_key"
  ) {
    sendError(res, "This section key already exists for this page.", 409);

    return true;
  }

  return false;
};

// Create a new page section
export const createPageSection = asyncHandler(
  async (req: Request, res: Response) => {
    const {
      pageId,
      sectionKey,
      title,
      content = {},
      designSettings = {},
      isVisible = true,
      sortOrder = 0,
    } = req.body;

    try {
      const result = await pool.query(
        `
          INSERT INTO page_sections (
            page_id,
            section_key,
            title,
            content,
            design_settings,
            is_visible,
            sort_order
          )
          VALUES (
            $1::bigint,
            $2::varchar(100),
            $3::varchar(200),
            $4::jsonb,
            $5::jsonb,
            $6::boolean,
            $7::integer
          )
          RETURNING *
        `,
        [
          pageId,
          sectionKey,
          title ?? null,
          JSON.stringify(content),
          JSON.stringify(designSettings),
          isVisible,
          sortOrder,
        ],
      );

      sendSuccess(
        res,
        "Page section created successfully.",
        {
          pageSection: result.rows[0],
        },
        201,
      );
    } catch (error: unknown) {
      if (handlePageSectionError(error, res)) {
        return;
      }

      throw error;
    }
  },
);

// Get all page sections
export const getPageSections = asyncHandler(
  async (_req: Request, res: Response) => {
    const result = await pool.query(
      `
        SELECT *
        FROM page_sections
        ORDER BY page_id ASC, sort_order ASC, id ASC
      `,
    );

    sendSuccess(res, "Page sections retrieved successfully.", {
      total: result.rows.length,
      pageSections: result.rows,
    });
  },
);

// Get one page section by ID
export const getPageSectionById = asyncHandler(
  async (req: Request, res: Response) => {
    const id = getPageSectionId(req);

    if (!id) {
      return sendError(res, "Invalid page section ID.", 400);
    }

    const result = await pool.query(
      `
        SELECT *
        FROM page_sections
        WHERE id = $1
        LIMIT 1
      `,
      [id],
    );

    if (result.rows.length === 0) {
      return sendError(res, "Page section not found.", 404);
    }

    sendSuccess(res, "Page section retrieved successfully.", {
      pageSection: result.rows[0],
    });
  },
);

// Update a page section
export const updatePageSection = asyncHandler(
  async (req: Request, res: Response) => {
    const id = getPageSectionId(req);

    if (!id) {
      return sendError(res, "Invalid page section ID.", 400);
    }

    // Only approved fields can be updated
    // page_id cannot be changed through this endpoint
    const fieldMap: Record<
      string,
      {
        column: string;
        cast: string;
        isJson?: boolean;
      }
    > = {
      sectionKey: {
        column: "section_key",
        cast: "varchar(100)",
      },

      title: {
        column: "title",
        cast: "varchar(200)",
      },

      content: {
        column: "content",
        cast: "jsonb",
        isJson: true,
      },

      designSettings: {
        column: "design_settings",
        cast: "jsonb",
        isJson: true,
      },

      isVisible: {
        column: "is_visible",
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

      const parameterValue = field.isJson ? JSON.stringify(value) : value;

      values.push(parameterValue);

      assignments.push(`${field.column} = $${values.length}::${field.cast}`);
    }

    if (assignments.length === 0) {
      return sendError(res, "No valid fields provided for update.", 400);
    }

    assignments.push("updated_at = CURRENT_TIMESTAMP");

    try {
      const result = await pool.query(
        `
          UPDATE page_sections
          SET ${assignments.join(", ")}
          WHERE id = $1
          RETURNING *
        `,
        values,
      );

      if (result.rows.length === 0) {
        return sendError(res, "Page section not found.", 404);
      }

      sendSuccess(res, "Page section updated successfully.", {
        pageSection: result.rows[0],
      });
    } catch (error: unknown) {
      if (handlePageSectionError(error, res)) {
        return;
      }

      throw error;
    }
  },
);

// Delete a page section
export const deletePageSection = asyncHandler(
  async (req: Request, res: Response) => {
    const id = getPageSectionId(req);

    if (!id) {
      return sendError(res, "Invalid page section ID.", 400);
    }

    const result = await pool.query(
      `
        DELETE FROM page_sections
        WHERE id = $1
        RETURNING id, page_id, section_key, title
      `,
      [id],
    );

    if (result.rows.length === 0) {
      return sendError(res, "Page section not found.", 404);
    }

    sendSuccess(res, "Page section deleted successfully.", {
      deletedPageSection: result.rows[0],
    });
  },
);
