import { Router } from "express";

import {
  getContactMessages,
  getContactMessageById,
  markContactMessageAsRead,
  archiveContactMessage,
  deleteContactMessage,
} from "../controllers/contactAdminController";

import { authenticateAdmin } from "../middleware/authenticateAdmin";

const router = Router();

// Protect all contact admin routes
router.use(authenticateAdmin);

// Get all contact messages
router.get("/", getContactMessages);

// Get one contact message
router.get("/:id", getContactMessageById);

// Mark message as read
router.patch("/:id/read", markContactMessageAsRead);

// Archive message
router.patch("/:id/archive", archiveContactMessage);

// Delete message
router.delete("/:id", deleteContactMessage);

export default router;
