import { z } from "zod";

// Allowed goal statuses in PostgreSQL
const goalStatus = z.enum(["planned", "in_progress", "completed"]);

// Shared goal fields
const goalFields = {
  title: z.string().trim().min(1).max(200),

  description: z.string().trim().nullable().optional(),

  status: goalStatus.optional(),

  isPublic: z.boolean().optional(),

  sortOrder: z.number().int().min(0).optional(),
};

// Create Goal
export const createGoalSchema = z.object({
  body: z.object({
    title: goalFields.title,
    description: goalFields.description,
    status: goalFields.status,
    isPublic: goalFields.isPublic,
    sortOrder: goalFields.sortOrder,
  }),

  params: z.object({}),
  query: z.object({}),
});

// Update Goal
export const updateGoalSchema = z.object({
  body: z
    .object({
      ...goalFields,
    })
    .partial()
    .refine((data) => Object.keys(data).length > 0, {
      message: "At least one field must be provided.",
    }),

  params: z.object({
    id: z.string().regex(/^[1-9]\d*$/),
  }),

  query: z.object({}),
});
