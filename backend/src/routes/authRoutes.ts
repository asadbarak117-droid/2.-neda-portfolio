import { Router } from "express";

import {
  loginAdmin,
  logoutAdmin,
  getCurrentAdmin,
} from "../controllers/authController";

import { authenticateAdmin } from "../middleware/authenticateAdmin";
import { validate } from "../middleware/validate";
import { loginSchema } from "../utils/schemas/authSchema";

const router = Router();

// Admin Login
router.post("/login", validate(loginSchema), loginAdmin);

// Get Current Admin (Protected)
router.get("/me", authenticateAdmin, getCurrentAdmin);

// Admin Logout
router.post("/logout", logoutAdmin);

export default router;
