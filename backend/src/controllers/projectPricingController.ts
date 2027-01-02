import { Request, Response } from "express";

import { pool } from "../config/database";
import { sendSuccess, sendError } from "../utils/apiResponse";
import { asyncHandler } from "../utils/asyncHandler";

const getDesignId = (req: Request): string | null => {
  const rawId = req.params.id;

  if (typeof rawId !== "string" || !/^[1-9]\d*$/.test(rawId)) {
    return null;
  }

  return rawId;
};

// =========================================
// PUBLIC: GET PUBLISHED WEBSITE DESIGNS
// =========================================

export const getPublicWebsiteDesigns = asyncHandler(
  async (_req: Request, res: Response) => {
    const result = await pool.query(
      `
        SELECT
          id,
          title,
          slug,
          category,
          description,
          price,
          currency,
          image_url AS image,
          features,
          sort_order AS "sortOrder"
        FROM website_designs
        WHERE status = 'published'
        ORDER BY sort_order ASC, created_at DESC
      `,
    );

    sendSuccess(res, "Website designs retrieved successfully.", {
      total: result.rows.length,
      designs: result.rows,
    });
  },
);

// =========================================
// PUBLIC: GET ONE DESIGN BY SLUG
// =========================================

export const getPublicWebsiteDesignBySlug = asyncHandler(
  async (req: Request, res: Response) => {
    const { slug } = req.params;

    const result = await pool.query(
      `
        SELECT
          id,
          title,
          slug,
          category,
          description,
          price,
          currency,
          image_url AS image,
          features,
          sort_order AS "sortOrder"
        FROM website_designs
        WHERE slug = $1
          AND status = 'published'
        LIMIT 1
      `,
      [slug],
    );

    if (result.rows.length === 0) {
      return sendError(res, "Website design not found.", 404);
    }

    sendSuccess(res, "Website design retrieved successfully.", {
      design: result.rows[0],
    });
  },
);

// =========================================
// ADMIN: GET ALL DESIGNS
// =========================================

export const getWebsiteDesigns = asyncHandler(
  async (_req: Request, res: Response) => {
    const result = await pool.query(
      `
        SELECT
          id,
          title,
          slug,
          category,
          description,
          price,
          currency,
          image_url AS "imageUrl",
          features,
          status,
          sort_order AS "sortOrder",
          created_at,
          updated_at
        FROM website_designs
        ORDER BY sort_order ASC, created_at DESC
      `,
    );

    sendSuccess(res, "Website designs retrieved successfully.", {
      total: result.rows.length,
      designs: result.rows,
    });
  },
);

// =========================================
// ADMIN: GET ONE DESIGN
// =========================================

export const getWebsiteDesignById = asyncHandler(
  async (req: Request, res: Response) => {
    const id = getDesignId(req);

    if (!id) {
      return sendError(res, "Invalid website design ID.", 400);
    }

    const result = await pool.query(
      `
        SELECT *
        FROM website_designs
        WHERE id = $1
        LIMIT 1
      `,
      [id],
    );

    if (result.rows.length === 0) {
      return sendError(res, "Website design not found.", 404);
    }

    sendSuccess(res, "Website design retrieved successfully.", {
      design: result.rows[0],
    });
  },
);

// =========================================
// ADMIN: CREATE DESIGN
// =========================================

export const createWebsiteDesign = asyncHandler(
  async (req: Request, res: Response) => {
    const {
      title,
      slug,
      category,
      description,
      price,
      currency = "USD",
      imageUrl = null,
      features = [],
      status = "draft",
      sortOrder = 0,
    } = req.body;

    const result = await pool.query(
      `
        INSERT INTO website_designs (
          title,
          slug,
          category,
          description,
          price,
          currency,
          image_url,
          features,
          status,
          sort_order
        )
        VALUES (
          $1, $2, $3, $4, $5, $6, $7,
          $8::jsonb, $9, $10
        )
        RETURNING *
      `,
      [
        title,
        slug,
        category,
        description,
        price,
        currency,
        imageUrl,
        JSON.stringify(features),
        status,
        sortOrder,
      ],
    );

    sendSuccess(
      res,
      "Website design created successfully.",
      {
        design: result.rows[0],
      },
      201,
    );
  },
);

// =========================================
// ADMIN: UPDATE DESIGN
// =========================================

export const updateWebsiteDesign = asyncHandler(
  async (req: Request, res: Response) => {
    const id = getDesignId(req);

    if (!id) {
      return sendError(res, "Invalid website design ID.", 400);
    }

    const fieldMap: Record<string, string> = {
      title: "title",
      slug: "slug",
      category: "category",
      description: "description",
      price: "price",
      currency: "currency",
      imageUrl: "image_url",
      features: "features",
      status: "status",
      sortOrder: "sort_order",
    };

    const values: unknown[] = [id];
    const assignments: string[] = [];

    for (const [key, value] of Object.entries(req.body)) {
      const column = fieldMap[key];

      if (!column) continue;

      const parameter = `$${values.length + 1}`;

      let expression = parameter;
      let parameterValue: unknown = value;

      if (key === "features") {
        expression += "::jsonb";
        parameterValue = JSON.stringify(value);
      }

      values.push(parameterValue);
      assignments.push(`${column} = ${expression}`);
    }

    if (assignments.length === 0) {
      return sendError(res, "No valid fields provided for update.", 400);
    }

    assignments.push("updated_at = CURRENT_TIMESTAMP");

    const result = await pool.query(
      `
        UPDATE website_designs
        SET ${assignments.join(", ")}
        WHERE id = $1
        RETURNING *
      `,
      values,
    );

    if (result.rows.length === 0) {
      return sendError(res, "Website design not found.", 404);
    }

    sendSuccess(res, "Website design updated successfully.", {
      design: result.rows[0],
    });
  },
);

// =========================================
// ADMIN: DELETE DESIGN
// =========================================

export const deleteWebsiteDesign = asyncHandler(
  async (req: Request, res: Response) => {
    const id = getDesignId(req);

    if (!id) {
      return sendError(res, "Invalid website design ID.", 400);
    }

    const result = await pool.query(
      `
        DELETE FROM website_designs
        WHERE id = $1
        RETURNING id, title
      `,
      [id],
    );

    if (result.rows.length === 0) {
      return sendError(res, "Website design not found.", 404);
    }

    sendSuccess(res, "Website design deleted successfully.", {
      deletedDesign: result.rows[0],
    });
  },
);
