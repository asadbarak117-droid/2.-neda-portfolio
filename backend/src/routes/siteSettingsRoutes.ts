import { Router } from "express";

import {
  getSiteSettings,
  updateSiteSettings,
} from "../controllers/siteSettingsController";

import { authenticateAdmin } from "../middleware/authenticateAdmin";
import { validate } from "../middleware/validate";

import { updateSiteSettingsSchema } from "../utils/schemas/siteSettingsSchema";

const router = Router();

// Protect all site settings management routes
router.use(authenticateAdmin);

// Get website settings
router.get("/", getSiteSettings);

// Update website settings
router.patch("/", validate(updateSiteSettingsSchema), updateSiteSettings);

export default router;
