import { Router } from "express";

import {
  createExperience,
  getExperiences,
  getExperienceById,
  updateExperience,
  deleteExperience,
} from "../controllers/experienceController";

import { authenticateAdmin } from "../middleware/authenticateAdmin";
import { validate } from "../middleware/validate";

import {
  createExperienceSchema,
  updateExperienceSchema,
} from "../utils/schemas/experienceSchema";

const router = Router();

// Protect all experience management routes
router.use(authenticateAdmin);

// Create an experience record
router.post("/", validate(createExperienceSchema), createExperience);

// Get all experience records
router.get("/", getExperiences);

// Get one experience record
router.get("/:id", getExperienceById);

// Update an experience record
router.patch("/:id", validate(updateExperienceSchema), updateExperience);

// Delete an experience record
router.delete("/:id", deleteExperience);

export default router;
