import { Request, Response } from "express";

import { pool } from "../config/database";
import { sendSuccess } from "../utils/apiResponse";
import { asyncHandler } from "../utils/asyncHandler";

export const getDashboardStats = asyncHandler(
  async (_req: Request, res: Response) => {
    const result = await pool.query(`
      SELECT
        (SELECT COUNT(*) FROM projects)::int AS total_projects,
        (SELECT COUNT(*) FROM projects WHERE status = 'published')::int AS published_projects,
        (SELECT COUNT(*) FROM projects WHERE status = 'draft')::int AS draft_projects,

        (SELECT COUNT(*) FROM skills)::int AS total_skills,
        (SELECT COUNT(*) FROM skills WHERE is_visible = TRUE)::int AS visible_skills,

        (SELECT COUNT(*) FROM services)::int AS total_services,
        (SELECT COUNT(*) FROM services WHERE is_visible = TRUE)::int AS visible_services,

        (SELECT COUNT(*) FROM contact_messages)::int AS total_messages,
        (SELECT COUNT(*) FROM contact_messages WHERE status = 'unread')::int AS unread_messages,
        (SELECT COUNT(*) FROM contact_messages WHERE status = 'read')::int AS read_messages,
        (SELECT COUNT(*) FROM contact_messages WHERE status = 'replied')::int AS replied_messages,
        (SELECT COUNT(*) FROM contact_messages WHERE status = 'archived')::int AS archived_messages,

        (SELECT COUNT(*) FROM pages)::int AS total_pages,
        (SELECT COUNT(*) FROM pages WHERE is_published = TRUE)::int AS published_pages,

        (SELECT COUNT(*) FROM education)::int AS total_education,
        (SELECT COUNT(*) FROM experience)::int AS total_experience
    `);

    sendSuccess(res, "Dashboard statistics retrieved successfully.", {
      stats: result.rows[0],
    });
  },
);
