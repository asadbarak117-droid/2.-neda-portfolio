import { Router } from "express";

import {
  createEducation,
  getEducation,
  getEducationById,
  updateEducation,
  deleteEducation,
} from "../controllers/educationController";

import { authenticateAdmin } from "../middleware/authenticateAdmin";
import { validate } from "../middleware/validate";

import {
  createEducationSchema,
  updateEducationSchema,
} from "../utils/schemas/educationSchema";

const router = Router();

// Protect all education management routes
router.use(authenticateAdmin);

// Create education record
router.post("/", validate(createEducationSchema), createEducation);

// Get all education records
router.get("/", getEducation);

// Get one education record
router.get("/:id", getEducationById);

// Update education record
router.patch("/:id", validate(updateEducationSchema), updateEducation);

// Delete education record
router.delete("/:id", deleteEducation);

export default router;
