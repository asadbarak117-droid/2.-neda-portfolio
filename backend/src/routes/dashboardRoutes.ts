import { Router } from "express";

import { getDashboardStats } from "../controllers/dashboardController";
import { authenticateAdmin } from "../middleware/authenticateAdmin";

const router = Router();

// Protect all dashboard routes
router.use(authenticateAdmin);

// Get dashboard statistics
router.get("/stats", getDashboardStats);

export default router;
