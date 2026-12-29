import "dotenv/config";

import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { rateLimit } from "express-rate-limit";

// Database
import { pool } from "./config/database";

// API Routes
import healthRoutes from "./routes/healthRoutes";
import contactRoutes from "./routes/contactRoutes";
import authRoutes from "./routes/authRoutes";
import publicRoutes from "./routes/publicRoutes";

// Admin API Routes
import contactAdminRoutes from "./routes/contactAdminRoutes";
import projectRoutes from "./routes/projectRoutes";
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
const PORT = Number(process.env.PORT) || 5000;

// Security Headers
app.use(helmet());

// CORS Configuration
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
  }),
);

// Request Body Limit
app.use(express.json({ limit: "10kb" }));

// Cookie Parser
app.use(cookieParser());

// API Rate Limiting
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 200,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  skip: () => process.env.NODE_ENV !== "production",
});

// Apply General Rate Limiting
app.use("/api", apiLimiter);

// Origin Protection
app.use("/api/auth", verifyOrigin);
app.use("/api/admin", verifyOrigin);

// Health API
app.use("/api/health", healthRoutes);

// Public Contact API
app.use("/api/contact", contactRoutes);

// Authentication Routes
app.use("/api/auth", authRoutes);

// Public Portfolio API
app.use("/api/public", publicRoutes);

// Protected Admin Routes
app.use("/api/admin/contact", contactAdminRoutes);
app.use("/api/admin/projects", projectRoutes);
app.use("/api/admin/skills", skillRoutes);
app.use("/api/admin/services", serviceRoutes);
app.use("/api/admin/education", educationRoutes);
app.use("/api/admin/experience", experienceRoutes);
app.use("/api/admin/goals", goalRoutes);
app.use("/api/admin/interests", interestRoutes);
app.use("/api/admin/social-links", socialLinkRoutes);
app.use("/api/admin/site-settings", siteSettingsRoutes);
app.use("/api/admin/pages", pageRoutes);
app.use("/api/admin/page-sections", pageSectionRoutes);

// 404 Handler
app.use(notFound);

// Global Error Handler
app.use(errorHandler);

// Start Server
const server = app.listen(PORT, () => {
  console.log(`Portfolio Backend running on http://localhost:${PORT}`);
});

// Graceful Shutdown
let isShuttingDown = false;

const shutdown = (signal: string): void => {
  if (isShuttingDown) {
    return;
  }

  isShuttingDown = true;

  console.log(`\n${signal} received. Starting graceful shutdown...`);

  // Force shutdown if graceful shutdown takes too long
  const forceExitTimer = setTimeout(() => {
    console.error("Graceful shutdown timed out.");
    process.exit(1);
  }, 10000);

  // Do not keep the event loop alive just for this timer
  forceExitTimer.unref();

  // Stop accepting new HTTP connections
  server.close((error) => {
    if (error) {
      console.error("HTTP server shutdown error:", error);
      process.exitCode = 1;
    } else {
      console.log("HTTP server closed successfully.");
    }

    // Close PostgreSQL connection pool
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

  // Close idle connections where supported
  server.closeIdleConnections();
};

// Handle terminal interruption
process.on("SIGINT", () => {
  shutdown("SIGINT");
});

// Handle production termination signal
process.on("SIGTERM", () => {
  shutdown("SIGTERM");
});
