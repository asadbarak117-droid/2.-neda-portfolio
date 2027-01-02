import { Router } from "express";

import {
  getPublicWebsiteDesigns,
  getPublicWebsiteDesignBySlug,
} from "../controllers/projectPricingController";

const router = Router();

// Get all published website designs
router.get("/", getPublicWebsiteDesigns);

// Get one published website design
router.get("/:slug", getPublicWebsiteDesignBySlug);

export default router;
