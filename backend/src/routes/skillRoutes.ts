import { Router } from "express";

import {
  createSkill,
  getSkills,
  getSkillById,
  updateSkill,
  deleteSkill,
} from "../controllers/skillController";

import { authenticateAdmin } from "../middleware/authenticateAdmin";
import { validate } from "../middleware/validate";

import {
  createSkillSchema,
  updateSkillSchema,
} from "../utils/schemas/skillSchema";

const router = Router();

// Protect all skill management routes
router.use(authenticateAdmin);

// Create a skill
router.post("/", validate(createSkillSchema), createSkill);

// Get all skills
router.get("/", getSkills);

// Get one skill
router.get("/:id", getSkillById);

// Update a skill
router.patch("/:id", validate(updateSkillSchema), updateSkill);

// Delete a skill
router.delete("/:id", deleteSkill);

export default router;
