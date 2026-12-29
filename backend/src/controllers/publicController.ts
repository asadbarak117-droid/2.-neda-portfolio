import { Request, Response } from "express";

import { pool } from "../config/database";
import { sendSuccess, sendError } from "../utils/apiResponse";
import { asyncHandler } from "../utils/asyncHandler";

// =====================================================
// 1. PUBLIC SITE SETTINGS
// =====================================================

export const getPublicSiteSettings = asyncHandler(
  async (_req: Request, res: Response) => {
    const result = await pool.query(
      `
        SELECT
          site_name,
          tagline,
          logo_url,
          favicon_url,
          contact_email,
          theme_settings,
          seo_defaults
        FROM site_settings
        WHERE id = 1
        LIMIT 1
      `,
    );

    if (result.rows.length === 0) {
      return sendError(res, "Site settings not found.", 404);
    }

    sendSuccess(res, "Public site settings retrieved successfully.", {
      settings: result.rows[0],
    });
  },
);

// =====================================================
// 2. PUBLIC PROJECTS
// =====================================================

export const getPublicProjects = asyncHandler(
  async (_req: Request, res: Response) => {
    const result = await pool.query(
      `
        SELECT
          id,
          title,
          slug,
          summary,
          description,
          cover_image_url,
          live_url,
          repository_url,
          technologies,
          is_featured,
          sort_order,
          published_at
        FROM projects
        WHERE status = 'published'
        ORDER BY
          is_featured DESC,
          sort_order ASC,
          published_at DESC NULLS LAST
      `,
    );

    sendSuccess(res, "Public projects retrieved successfully.", {
      total: result.rows.length,
      projects: result.rows,
    });
  },
);

// Get one published project by slug
export const getPublicProjectBySlug = asyncHandler(
  async (req: Request, res: Response) => {
    const { slug } = req.params;

    const result = await pool.query(
      `
        SELECT
          id,
          title,
          slug,
          summary,
          description,
          cover_image_url,
          live_url,
          repository_url,
          technologies,
          is_featured,
          sort_order,
          published_at
        FROM projects
        WHERE slug = $1
          AND status = 'published'
        LIMIT 1
      `,
      [slug],
    );

    if (result.rows.length === 0) {
      return sendError(res, "Project not found.", 404);
    }

    sendSuccess(res, "Public project retrieved successfully.", {
      project: result.rows[0],
    });
  },
);

// =====================================================
// 3. PUBLIC SKILLS
// =====================================================

export const getPublicSkills = asyncHandler(
  async (_req: Request, res: Response) => {
    const result = await pool.query(
      `
        SELECT
          id,
          name,
          category,
          proficiency,
          icon_url,
          sort_order
        FROM skills
        WHERE is_visible = TRUE
        ORDER BY
          sort_order ASC,
          category ASC NULLS LAST,
          name ASC
      `,
    );

    sendSuccess(res, "Public skills retrieved successfully.", {
      total: result.rows.length,
      skills: result.rows,
    });
  },
);

// =====================================================
// 4. PUBLIC SERVICES
// =====================================================

export const getPublicServices = asyncHandler(
  async (_req: Request, res: Response) => {
    const result = await pool.query(
      `
        SELECT
          id,
          title,
          description,
          icon_url,
          sort_order
        FROM services
        WHERE is_visible = TRUE
        ORDER BY sort_order ASC, id ASC
      `,
    );

    sendSuccess(res, "Public services retrieved successfully.", {
      total: result.rows.length,
      services: result.rows,
    });
  },
);

// =====================================================
// 5. PUBLIC EDUCATION
// =====================================================

export const getPublicEducation = asyncHandler(
  async (_req: Request, res: Response) => {
    const result = await pool.query(
      `
        SELECT
          id,
          institution,
          qualification,
          field_of_study,
          description,
          start_date,
          end_date,
          is_current,
          sort_order
        FROM education
        ORDER BY
          sort_order ASC,
          start_date DESC NULLS LAST
      `,
    );

    sendSuccess(res, "Public education retrieved successfully.", {
      total: result.rows.length,
      education: result.rows,
    });
  },
);

// =====================================================
// 6. PUBLIC EXPERIENCE
// =====================================================

export const getPublicExperiences = asyncHandler(
  async (_req: Request, res: Response) => {
    const result = await pool.query(
      `
        SELECT
          id,
          company,
          job_title,
          employment_type,
          description,
          start_date,
          end_date,
          is_current,
          sort_order
        FROM experience
        ORDER BY
          sort_order ASC,
          start_date DESC NULLS LAST
      `,
    );

    sendSuccess(res, "Public experience retrieved successfully.", {
      total: result.rows.length,
      experiences: result.rows,
    });
  },
);

// =====================================================
// 7. PUBLIC GOALS
// =====================================================

export const getPublicGoals = asyncHandler(
  async (_req: Request, res: Response) => {
    const result = await pool.query(
      `
        SELECT
          id,
          title,
          description,
          status,
          sort_order
        FROM goals
        WHERE is_public = TRUE
        ORDER BY sort_order ASC, id ASC
      `,
    );

    sendSuccess(res, "Public goals retrieved successfully.", {
      total: result.rows.length,
      goals: result.rows,
    });
  },
);

// =====================================================
// 8. PUBLIC INTERESTS
// =====================================================

export const getPublicInterests = asyncHandler(
  async (_req: Request, res: Response) => {
    const result = await pool.query(
      `
        SELECT
          id,
          title,
          description,
          icon_name,
          sort_order
        FROM interests
        WHERE is_visible = TRUE
        ORDER BY sort_order ASC, id ASC
      `,
    );

    sendSuccess(res, "Public interests retrieved successfully.", {
      total: result.rows.length,
      interests: result.rows,
    });
  },
);

// =====================================================
// 9. PUBLIC SOCIAL LINKS
// =====================================================

export const getPublicSocialLinks = asyncHandler(
  async (_req: Request, res: Response) => {
    const result = await pool.query(
      `
        SELECT
          id,
          platform,
          label,
          url,
          icon_name,
          sort_order
        FROM social_links
        WHERE is_visible = TRUE
        ORDER BY sort_order ASC, id ASC
      `,
    );

    sendSuccess(res, "Public social links retrieved successfully.", {
      total: result.rows.length,
      socialLinks: result.rows,
    });
  },
);

// =====================================================
// 10. PUBLIC PAGES
// =====================================================

export const getPublicPages = asyncHandler(
  async (_req: Request, res: Response) => {
    const result = await pool.query(
      `
        SELECT
          id,
          slug,
          title,
          meta_title,
          meta_description
        FROM pages
        WHERE is_published = TRUE
        ORDER BY id ASC
      `,
    );

    sendSuccess(res, "Public pages retrieved successfully.", {
      total: result.rows.length,
      pages: result.rows,
    });
  },
);

// Get one published page and its visible sections
export const getPublicPageBySlug = asyncHandler(
  async (req: Request, res: Response) => {
    const { slug } = req.params;

    const pageResult = await pool.query(
      `
        SELECT
          id,
          slug,
          title,
          meta_title,
          meta_description
        FROM pages
        WHERE slug = $1
          AND is_published = TRUE
        LIMIT 1
      `,
      [slug],
    );

    if (pageResult.rows.length === 0) {
      return sendError(res, "Page not found.", 404);
    }

    const page = pageResult.rows[0];

    const sectionResult = await pool.query(
      `
        SELECT
          id,
          section_key,
          title,
          content,
          design_settings,
          sort_order
        FROM page_sections
        WHERE page_id = $1
          AND is_visible = TRUE
        ORDER BY sort_order ASC, id ASC
      `,
      [page.id],
    );

    sendSuccess(res, "Public page retrieved successfully.", {
      page: {
        ...page,
        sections: sectionResult.rows,
      },
    });
  },
);
