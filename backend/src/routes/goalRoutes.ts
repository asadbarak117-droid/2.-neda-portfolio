import { Router } from "express";

import {
  createGoal,
  getGoals,
  getGoalById,
  updateGoal,
  deleteGoal,
} from "../controllers/goalController";

import { authenticateAdmin } from "../middleware/authenticateAdmin";
import { validate } from "../middleware/validate";

import {
  createGoalSchema,
  updateGoalSchema,
} from "../utils/schemas/goalSchema";

const router = Router();

// Protect all goal management routes
router.use(authenticateAdmin);

// Create a goal
router.post("/", validate(createGoalSchema), createGoal);

// Get all goals
router.get("/", getGoals);

// Get one goal
router.get("/:id", getGoalById);

// Update a goal
router.patch("/:id", validate(updateGoalSchema), updateGoal);

// Delete a goal
router.delete("/:id", deleteGoal);

export default router;
