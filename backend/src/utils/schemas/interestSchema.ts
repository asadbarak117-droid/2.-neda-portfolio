import { z } from "zod";

// Shared interest fields
const interestFields = {
  title: z.string().trim().min(1).max(150),

  description: z.string().trim().nullable().optional(),

  iconName: z.string().trim().max(100).nullable().optional(),

  sortOrder: z.number().int().min(0).optional(),

  isVisible: z.boolean().optional(),
};

// Create Interest
export const createInterestSchema = z.object({
  body: z.object({
    title: interestFields.title,
    description: interestFields.description,
    iconName: interestFields.iconName,
    sortOrder: interestFields.sortOrder,
    isVisible: interestFields.isVisible,
  }),

  params: z.object({}),
  query: z.object({}),
});

// Update Interest
export const updateInterestSchema = z.object({
  body: z
    .object({
      ...interestFields,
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
