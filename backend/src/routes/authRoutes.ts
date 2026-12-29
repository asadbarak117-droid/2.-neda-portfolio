import { Router } from "express";
import { rateLimit } from "express-rate-limit";

import {
  loginAdmin,
  logoutAdmin,
  getCurrentAdmin,
} from "../controllers/authController";

import { authenticateAdmin } from "../middleware/authenticateAdmin";
import { validate } from "../middleware/validate";
import { loginSchema } from "../utils/schemas/authSchema";

const router = Router();

// Dedicated Login Rate Limiter
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  message: {
    success: false,
    message: "Too many login attempts. Please try again later.",
  },
});

// Admin Login
router.post("/login", loginLimiter, validate(loginSchema), loginAdmin);

// Get Current Admin
router.get("/me", authenticateAdmin, getCurrentAdmin);

// Logout and revoke all existing sessions
router.post("/logout", authenticateAdmin, logoutAdmin);

export default router;
