import { Router } from "express";

import {
  getPublicSiteSettings,
  getPublicProjects,
  getPublicProjectBySlug,
  getPublicSkills,
  getPublicServices,
  getPublicEducation,
  getPublicExperiences,
  getPublicGoals,
  getPublicInterests,
  getPublicSocialLinks,
  getPublicPages,
  getPublicPageBySlug,
} from "../controllers/publicController";

import {
  getPublicWebsiteDesigns,
  getPublicWebsiteDesignBySlug,
} from "../controllers/projectPricingController";

const router = Router();

// Public website settings
router.get("/site-settings", getPublicSiteSettings);

// Public website designs and pricing
router.get("/projects/pricing", getPublicWebsiteDesigns);
router.get("/projects/pricing/:slug", getPublicWebsiteDesignBySlug);

// Public projects
router.get("/projects", getPublicProjects);
router.get("/projects/:slug", getPublicProjectBySlug);

// Public skills
router.get("/skills", getPublicSkills);

// Public services
router.get("/services", getPublicServices);

// Public education
router.get("/education", getPublicEducation);

// Public experience
router.get("/experience", getPublicExperiences);

// Public goals
router.get("/goals", getPublicGoals);

// Public interests
router.get("/interests", getPublicInterests);

// Public social links
router.get("/social-links", getPublicSocialLinks);

// Public pages
router.get("/pages", getPublicPages);
router.get("/pages/:slug", getPublicPageBySlug);

export default router;
