import "dotenv/config";

import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { rateLimit } from "express-rate-limit";

// API Routes
import healthRoutes from "./routes/healthRoutes";
import contactRoutes from "./routes/contactRoutes";
import authRoutes from "./routes/authRoutes";
import contactAdminRoutes from "./routes/contactAdminRoutes";
import projectRoutes from "./routes/projectRoutes";
import skillRoutes from "./routes/skillRoutes";
import serviceRoutes from "./routes/serviceRoutes";
import educationRoutes from "./routes/educationRoutes";
import experienceRoutes from "./routes/experienceRoutes";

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

// Apply Rate Limiting
app.use("/api", apiLimiter);

// Public API Routes
app.use("/api/health", healthRoutes);
app.use("/api/contact", contactRoutes);

// Authentication Routes
app.use("/api/auth", authRoutes);

// Protected Admin Routes
app.use("/api/admin/contact", contactAdminRoutes);
app.use("/api/admin/projects", projectRoutes);
app.use("/api/admin/skills", skillRoutes);
app.use("/api/admin/services", serviceRoutes);
app.use("/api/admin/education", educationRoutes);
app.use("/api/admin/experience", experienceRoutes);

// 404 Handler
app.use(notFound);

// Global Error Handler
app.use(errorHandler);

// Start Server
app.listen(PORT, () => {
  console.log(`Portfolio Backend running on http://localhost:${PORT}`);
});
