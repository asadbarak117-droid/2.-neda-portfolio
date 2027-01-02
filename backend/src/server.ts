import "dotenv/config";

import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { rateLimit } from "express-rate-limit";

// Database
import { pool } from "./config/database";

// Public API Routes
import healthRoutes from "./routes/healthRoutes";
import contactRoutes from "./routes/contactRoutes";
import authRoutes from "./routes/authRoutes";
import publicRoutes from "./routes/publicRoutes";

// Admin API Routes
import dashboardRoutes from "./routes/dashboardRoutes";
import contactAdminRoutes from "./routes/contactAdminRoutes";
import projectRoutes from "./routes/projectRoutes";
import projectPricingRoutes from "./routes/projectPricingRoutes";
import skillRoutes from "./routes/skillRoutes";
import serviceRoutes from "./routes/serviceRoutes";
import educationRoutes from "./routes/educationRoutes";
import experienceRoutes from "./routes/experienceRoutes";
import goalRoutes from "./routes/goalRoutes";
import interestRoutes from "./routes/interestRoutes";
import socialLinkRoutes from "./routes/socialLinkRoutes";
import siteSettingsRoutes from "./routes/siteSettingsRoutes";
import pageRoutes from "./routes/pageRoutes";
import pageSectionRoutes from "./routes/pageSectionRoutes";

// Security Middleware
import { verifyOrigin } from "./middleware/verifyOrigin";

// Error Handlers
import { errorHandler } from "./middleware/errorHandler";
import { notFound } from "./middleware/notFound";

// Application
const app = express();

// Server Port
const PORT = Number(process.env.PORT) || 5000;

// Security Headers
app.use(helmet());

// CORS Configuration
const allowedOrigins = (process.env.FRONTEND_URL || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim().replace(/\/$/, ""))
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin.replace(/\/$/, ""))) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
  }),
);

// Request Body Limit
app.use(express.json({ limit: "10kb" }));

// Cookie Parser
app.use(cookieParser());

// General API Rate Limiting
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 200,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  skip: () => process.env.NODE_ENV !== "production",
});

// Apply Rate Limiting
app.use("/api", apiLimiter);

// Origin Protection
app.use("/api/auth", verifyOrigin);
app.use("/api/admin", verifyOrigin);

// Health API
app.use("/api/health", healthRoutes);

// Public Contact API
app.use("/api/contact", contactRoutes);

// Authentication API
app.use("/api/auth", authRoutes);

// Public Portfolio API
app.use("/api/public", publicRoutes);

// =========================================
// PROTECTED ADMIN APIs
// =========================================

app.use("/api/admin/dashboard", dashboardRoutes);
app.use("/api/admin/contact", contactAdminRoutes);

// IMPORTANT: Pricing route must come before Projects route.
// Otherwise "pricing" can be interpreted as a project ID.
app.use("/api/admin/projects/pricing", projectPricingRoutes);

// Projects API
app.use("/api/admin/projects", projectRoutes);

app.use("/api/admin/skills", skillRoutes);
app.use("/api/admin/services", serviceRoutes);

app.use("/api/admin/education", educationRoutes);
app.use("/api/admin/experience", experienceRoutes);

app.use("/api/admin/goals", goalRoutes);
app.use("/api/admin/interests", interestRoutes);
app.use("/api/admin/social-links", socialLinkRoutes);

app.use("/api/admin/site-settings", siteSettingsRoutes);

// Page Management APIs
app.use("/api/admin/pages", pageRoutes);
app.use("/api/admin/page-sections", pageSectionRoutes);

// =========================================
// ERROR HANDLING
// =========================================

// 404 Handler
app.use(notFound);

// Global Error Handler
app.use(errorHandler);

// =========================================
// START SERVER
// =========================================

const server = app.listen(PORT, "0.0.0.0", () => {
  console.log(`Portfolio Backend running on port ${PORT}`);
});

// =========================================
// GRACEFUL SHUTDOWN
// =========================================

let isShuttingDown = false;

const shutdown = (signal: string): void => {
  if (isShuttingDown) return;

  isShuttingDown = true;

  console.log(`\n${signal} received. Starting graceful shutdown...`);

  const forceExitTimer = setTimeout(() => {
    console.error("Graceful shutdown timed out.");
    process.exit(1);
  }, 10000);

  forceExitTimer.unref();

  server.close((error) => {
    if (error) {
      console.error("HTTP server shutdown error:", error);
      process.exitCode = 1;
    }

    pool
      .end()
      .then(() => {
        console.log("PostgreSQL connection pool closed.");
      })
      .catch((dbError: Error) => {
        console.error("Database shutdown error:", dbError);
        process.exitCode = 1;
      })
      .finally(() => {
        clearTimeout(forceExitTimer);
        console.log("Backend shutdown completed.");
      });
  });

  server.closeIdleConnections();
};

// Handle Terminal Interruption
process.on("SIGINT", () => {
  shutdown("SIGINT");
});

// Handle Production Termination
process.on("SIGTERM", () => {
  shutdown("SIGTERM");
});
