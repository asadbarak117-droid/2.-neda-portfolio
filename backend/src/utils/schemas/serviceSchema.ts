import { z } from "zod";

// Shared service fields
const serviceFields = {
  title: z.string().trim().min(2).max(200),

  description: z.string().trim().max(10000).nullable().optional(),

  iconUrl: z.string().trim().max(2048).nullable().optional(),

  sortOrder: z.number().int().min(0).optional(),

  isVisible: z.boolean().optional(),
};

// Create Service
export const createServiceSchema = z.object({
  body: z.object({
    title: serviceFields.title,
    description: serviceFields.description,
    iconUrl: serviceFields.iconUrl,
    sortOrder: serviceFields.sortOrder,
    isVisible: serviceFields.isVisible,
  }),

  params: z.object({}),
  query: z.object({}),
});

// Update Service
export const updateServiceSchema = z.object({
  body: z
    .object({
      ...serviceFields,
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
