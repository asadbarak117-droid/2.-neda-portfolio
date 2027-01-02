import { Request, Response } from "express";

import { pool } from "../config/database";
import { sendSuccess, sendError } from "../utils/apiResponse";
import { asyncHandler } from "../utils/asyncHandler";

// Validate and normalize project ID
const getProjectId = (req: Request): string | null => {
  const rawId = req.params.id;

  if (typeof rawId !== "string" || !/^[1-9]\d*$/.test(rawId)) {
    return null;
  }

  return rawId;
};

// Create a new project
export const createProject = asyncHandler(
  async (req: Request, res: Response) => {
    const {
      title,
      slug,
      summary,
      description,
      coverImageUrl,
      technologies = [],
      status = "draft",
      isFeatured = false,
      sortOrder = 0,
    } = req.body;

    // Support both frontend naming conventions
    const liveUrl = req.body.liveUrl ?? req.body.liveDemoUrl;
    const repositoryUrl = req.body.repositoryUrl ?? req.body.githubUrl;

    const result = await pool.query(
      `
        INSERT INTO projects (
          title,
          slug,
          summary,
          description,
          cover_image_url,
          live_url,
          repository_url,
          technologies,
          status,
          is_featured,
          sort_order,
          published_at
        )
        VALUES (
          $1,
          $2,
          $3,
          $4,
          $5,
          $6,
          $7,
          $8::jsonb,
          $9::varchar(20),
          $10::boolean,
          $11::integer,
          CASE
            WHEN $12::boolean THEN CURRENT_TIMESTAMP
            ELSE NULL
          END
        )
        RETURNING *
      `,
      [
        title,
        slug,
        summary ?? null,
        description ?? null,
        coverImageUrl ?? null,
        liveUrl ?? null,
        repositoryUrl ?? null,
        JSON.stringify(technologies),
        status,
        isFeatured,
        sortOrder,
        status === "published",
      ],
    );

    sendSuccess(
      res,
      "Project created successfully.",
      {
        project: result.rows[0],
      },
      201,
    );
  },
);

// Get all projects
export const getProjects = asyncHandler(
  async (_req: Request, res: Response) => {
    const result = await pool.query(
      `
        SELECT *
        FROM projects
        ORDER BY sort_order ASC, created_at DESC
      `,
    );

    sendSuccess(res, "Projects retrieved successfully.", {
      total: result.rows.length,
      projects: result.rows,
    });
  },
);

// Get one project by ID
export const getProjectById = asyncHandler(
  async (req: Request, res: Response) => {
    const id = getProjectId(req);

    if (!id) {
      return sendError(res, "Invalid project ID.", 400);
    }

    const result = await pool.query(
      `
        SELECT *
        FROM projects
        WHERE id = $1
        LIMIT 1
      `,
      [id],
    );

    if (result.rows.length === 0) {
      return sendError(res, "Project not found.", 404);
    }

    sendSuccess(res, "Project retrieved successfully.", {
      project: result.rows[0],
    });
  },
);

// Update a project
export const updateProject = asyncHandler(
  async (req: Request, res: Response) => {
    const id = getProjectId(req);

    if (!id) {
      return sendError(res, "Invalid project ID.", 400);
    }

    // Map frontend fields to database columns
    const fieldMap: Record<string, string> = {
      title: "title",
      slug: "slug",
      summary: "summary",
      description: "description",
      coverImageUrl: "cover_image_url",

      // Live Demo URL
      liveUrl: "live_url",
      liveDemoUrl: "live_url",

      // GitHub Repository URL
      repositoryUrl: "repository_url",
      githubUrl: "repository_url",

      technologies: "technologies",
      status: "status",
      isFeatured: "is_featured",
      sortOrder: "sort_order",
    };

    const values: unknown[] = [id];
    const assignments: string[] = [];

    // Build safe parameterized SQL assignments
    for (const [key, value] of Object.entries(req.body)) {
      const column = fieldMap[key];

      if (!column) {
        continue;
      }

      const parameter = `$${values.length + 1}`;

      let expression = parameter;
      let parameterValue: unknown = value;

      if (key === "technologies") {
        expression += "::jsonb";
        parameterValue = JSON.stringify(value);
      } else if (key === "status") {
        expression += "::varchar(20)";
      } else if (key === "isFeatured") {
        expression += "::boolean";
      } else if (key === "sortOrder") {
        expression += "::integer";
      }

      values.push(parameterValue);

      assignments.push(`${column} = ${expression}`);
    }

    if (assignments.length === 0) {
      return sendError(res, "No valid fields provided for update.", 400);
    }

    // Update publication date
    const shouldPublish = req.body.status === "published";

    values.push(shouldPublish);

    const publishedParameter = `$${values.length}`;

    assignments.push(
      `
        published_at = CASE
          WHEN ${publishedParameter}::boolean
            AND published_at IS NULL
          THEN CURRENT_TIMESTAMP
          ELSE published_at
        END
      `,
    );

    assignments.push("updated_at = CURRENT_TIMESTAMP");

    const result = await pool.query(
      `
        UPDATE projects
        SET ${assignments.join(", ")}
        WHERE id = $1
        RETURNING *
      `,
      values,
    );

    if (result.rows.length === 0) {
      return sendError(res, "Project not found.", 404);
    }

    sendSuccess(res, "Project updated successfully.", {
      project: result.rows[0],
    });
  },
);

// Delete a project
export const deleteProject = asyncHandler(
  async (req: Request, res: Response) => {
    const id = getProjectId(req);

    if (!id) {
      return sendError(res, "Invalid project ID.", 400);
    }

    const result = await pool.query(
      `
        DELETE FROM projects
        WHERE id = $1
        RETURNING id, title
      `,
      [id],
    );

    if (result.rows.length === 0) {
      return sendError(res, "Project not found.", 404);
    }

    sendSuccess(res, "Project deleted successfully.", {
      deletedProject: result.rows[0],
    });
  },
);
