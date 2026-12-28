import { Router } from "express";

import {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
} from "../controllers/projectController";

import { authenticateAdmin } from "../middleware/authenticateAdmin";
import { validate } from "../middleware/validate";

import {
  createProjectSchema,
  updateProjectSchema,
} from "../utils/schemas/projectSchema";

const router = Router();

// All project management routes require admin authentication
router.use(authenticateAdmin);

// Create a project
router.post("/", validate(createProjectSchema), createProject);

// Get all projects
router.get("/", getProjects);

// Get one project
router.get("/:id", getProjectById);

// Update a project
router.patch("/:id", validate(updateProjectSchema), updateProject);

// Delete a project
router.delete("/:id", deleteProject);

export default router;
