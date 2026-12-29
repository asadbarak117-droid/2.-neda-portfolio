import { Router } from "express";
import { rateLimit } from "express-rate-limit";

import { createContactMessage } from "../controllers/contactController";
import { validate } from "../middleware/validate";
import { contactSchema } from "../utils/schemas/contactSchema";

const router = Router();

// Contact form rate limiter
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many messages submitted. Please try again after 15 minutes.",
  },
});

// Submit contact message
router.post("/", contactLimiter, validate(contactSchema), createContactMessage);

export default router;
