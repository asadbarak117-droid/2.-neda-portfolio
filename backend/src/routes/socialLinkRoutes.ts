import { Router } from "express";

import {
  createSocialLink,
  getSocialLinks,
  getSocialLinkById,
  updateSocialLink,
  deleteSocialLink,
} from "../controllers/socialLinkController";

import { authenticateAdmin } from "../middleware/authenticateAdmin";
import { validate } from "../middleware/validate";

import {
  createSocialLinkSchema,
  updateSocialLinkSchema,
} from "../utils/schemas/socialLinkSchema";

const router = Router();

// Protect all social link management routes
router.use(authenticateAdmin);

// Create a social link
router.post("/", validate(createSocialLinkSchema), createSocialLink);

// Get all social links
router.get("/", getSocialLinks);

// Get one social link
router.get("/:id", getSocialLinkById);

// Update a social link
router.patch("/:id", validate(updateSocialLinkSchema), updateSocialLink);

// Delete a social link
router.delete("/:id", deleteSocialLink);

export default router;
