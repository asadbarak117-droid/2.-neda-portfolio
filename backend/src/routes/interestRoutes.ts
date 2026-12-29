import { Router } from "express";

import {
  createInterest,
  getInterests,
  getInterestById,
  updateInterest,
  deleteInterest,
} from "../controllers/interestController";

import { authenticateAdmin } from "../middleware/authenticateAdmin";
import { validate } from "../middleware/validate";

import {
  createInterestSchema,
  updateInterestSchema,
} from "../utils/schemas/interestSchema";

const router = Router();

// Protect all interest management routes
router.use(authenticateAdmin);

// Create an interest
router.post("/", validate(createInterestSchema), createInterest);

// Get all interests
router.get("/", getInterests);

// Get one interest
router.get("/:id", getInterestById);

// Update an interest
router.patch("/:id", validate(updateInterestSchema), updateInterest);

// Delete an interest
router.delete("/:id", deleteInterest);

export default router;
