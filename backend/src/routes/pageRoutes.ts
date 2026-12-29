import { Router } from "express";

import {
  createPage,
  getPages,
  getPageById,
  updatePage,
  deletePage,
} from "../controllers/pageController";

import { authenticateAdmin } from "../middleware/authenticateAdmin";
import { validate } from "../middleware/validate";

import {
  createPageSchema,
  updatePageSchema,
} from "../utils/schemas/pageSchema";

const router = Router();

// Protect all page management routes
router.use(authenticateAdmin);

// Create a page
router.post("/", validate(createPageSchema), createPage);

// Get all pages
router.get("/", getPages);

// Get one page
router.get("/:id", getPageById);

// Update a page
router.patch("/:id", validate(updatePageSchema), updatePage);

// Delete a page
router.delete("/:id", deletePage);

export default router;
