import { Router } from "express";

import {
  createPageSection,
  getPageSections,
  getPageSectionById,
  updatePageSection,
  deletePageSection,
} from "../controllers/pageSectionController";

import { authenticateAdmin } from "../middleware/authenticateAdmin";
import { validate } from "../middleware/validate";

import {
  createPageSectionSchema,
  updatePageSectionSchema,
} from "../utils/schemas/pageSectionSchema";

const router = Router();

// Protect all page section management routes
router.use(authenticateAdmin);

// Create a page section
router.post("/", validate(createPageSectionSchema), createPageSection);

// Get all page sections
router.get("/", getPageSections);

// Get one page section
router.get("/:id", getPageSectionById);

// Update a page section
router.patch("/:id", validate(updatePageSectionSchema), updatePageSection);

// Delete a page section
router.delete("/:id", deletePageSection);

export default router;
