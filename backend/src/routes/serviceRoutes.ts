import { Router } from "express";

import {
  createService,
  getServices,
  getServiceById,
  updateService,
  deleteService,
} from "../controllers/serviceController";

import { authenticateAdmin } from "../middleware/authenticateAdmin";
import { validate } from "../middleware/validate";

import {
  createServiceSchema,
  updateServiceSchema,
} from "../utils/schemas/serviceSchema";

const router = Router();

// Protect all service management routes
router.use(authenticateAdmin);

// Create a service
router.post("/", validate(createServiceSchema), createService);

// Get all services
router.get("/", getServices);

// Get one service
router.get("/:id", getServiceById);

// Update a service
router.patch("/:id", validate(updateServiceSchema), updateService);

// Delete a service
router.delete("/:id", deleteService);

export default router;
