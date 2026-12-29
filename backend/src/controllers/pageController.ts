import { Request, Response } from "express";

import { pool } from "../config/database";
import { sendSuccess, sendError } from "../utils/apiResponse";
import { asyncHandler } from "../utils/asyncHandler";

// Validate and normalize page ID
const getPageId = (req: Request): string | null => {
  const rawId = req.params.id;
  const id = Array.isArray(rawId) ? rawId[0] : rawId;

  if (typeof id !== "string" || !/^[1-9]\d*$/.test(id)) {
    return null;
  }

  return id;
};

// Create a new page
export const createPage = asyncHandler(async (req: Request, res: Response) => {
  const {
    slug,
    title,
    metaTitle,
    metaDescription,
    isPublished = false,
  } = req.body;

  try {
    const result = await pool.query(
      `
          INSERT INTO pages (
            slug,
            title,
            meta_title,
            meta_description,
            is_published
          )
          VALUES (
            $1::varchar(150),
            $2::varchar(200),
            $3::varchar(200),
            $4::text,
            $5::boolean
          )
          RETURNING *
        `,
      [slug, title, metaTitle ?? null, metaDescription ?? null, isPublished],
    );

    sendSuccess(
      res,
      "Page created successfully.",
      { page: result.rows[0] },
      201,
    );
  } catch (error: unknown) {
    const dbError = error as { code?: string };

    if (dbError.code === "23505") {
      return sendError(res, "A page with this slug already exists.", 409);
    }

    throw error;
  }
});

// Get all pages
export const getPages = asyncHandler(async (_req: Request, res: Response) => {
  const result = await pool.query(
    `
        SELECT *
        FROM pages
        ORDER BY created_at DESC, id DESC
      `,
  );

  sendSuccess(res, "Pages retrieved successfully.", {
    total: result.rows.length,
    pages: result.rows,
  });
});

// Get one page by ID
export const getPageById = asyncHandler(async (req: Request, res: Response) => {
  const id = getPageId(req);

  if (!id) {
    return sendError(res, "Invalid page ID.", 400);
  }

  const result = await pool.query(
    `
        SELECT *
        FROM pages
        WHERE id = $1
        LIMIT 1
      `,
    [id],
  );

  if (result.rows.length === 0) {
    return sendError(res, "Page not found.", 404);
  }

  sendSuccess(res, "Page retrieved successfully.", { page: result.rows[0] });
});

// Update a page
export const updatePage = asyncHandler(async (req: Request, res: Response) => {
  const id = getPageId(req);

  if (!id) {
    return sendError(res, "Invalid page ID.", 400);
  }

  // Only approved database columns can be updated
  const fieldMap: Record<string, { column: string; cast: string }> = {
    slug: {
      column: "slug",
      cast: "varchar(150)",
    },
    title: {
      column: "title",
      cast: "varchar(200)",
    },
    metaTitle: {
      column: "meta_title",
      cast: "varchar(200)",
    },
    metaDescription: {
      column: "meta_description",
      cast: "text",
    },
    isPublished: {
      column: "is_published",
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

  assignments.push("updated_at = CURRENT_TIMESTAMP");

  try {
    const result = await pool.query(
      `
          UPDATE pages
          SET ${assignments.join(", ")}
          WHERE id = $1
          RETURNING *
        `,
      values,
    );

    if (result.rows.length === 0) {
      return sendError(res, "Page not found.", 404);
    }

    sendSuccess(res, "Page updated successfully.", { page: result.rows[0] });
  } catch (error: unknown) {
    const dbError = error as { code?: string };

    if (dbError.code === "23505") {
      return sendError(res, "A page with this slug already exists.", 409);
    }

    throw error;
  }
});

// Delete a page
export const deletePage = asyncHandler(async (req: Request, res: Response) => {
  const id = getPageId(req);

  if (!id) {
    return sendError(res, "Invalid page ID.", 400);
  }

  const result = await pool.query(
    `
        DELETE FROM pages
        WHERE id = $1
        RETURNING id, slug, title
      `,
    [id],
  );

  if (result.rows.length === 0) {
    return sendError(res, "Page not found.", 404);
  }

  sendSuccess(res, "Page deleted successfully.", {
    deletedPage: result.rows[0],
  });
});
