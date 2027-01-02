import { Router } from "express";

import {
  createWebsiteDesign,
  getWebsiteDesigns,
  getWebsiteDesignById,
  updateWebsiteDesign,
  deleteWebsiteDesign,
} from "../controllers/projectPricingController";

import { authenticateAdmin } from "../middleware/authenticateAdmin";
import { validate } from "../middleware/validate";

import {
  createProjectPricingSchema,
  updateProjectPricingSchema,
} from "../utils/schemas/projectPricingSchema";

const router = Router();

// Admin authentication
router.use(authenticateAdmin);

// Create
router.post("/", validate(createProjectPricingSchema), createWebsiteDesign);

// Get all
router.get("/", getWebsiteDesigns);

// Get one
router.get("/:id", getWebsiteDesignById);

// Update
router.patch("/:id", validate(updateProjectPricingSchema), updateWebsiteDesign);

// Delete
router.delete("/:id", deleteWebsiteDesign);

export default router;
