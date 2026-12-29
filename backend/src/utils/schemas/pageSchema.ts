import { z } from "zod";

// Shared page fields
const pageFields = {
  slug: z.string().trim().min(1).max(150),

  title: z.string().trim().min(1).max(200),

  metaTitle: z.string().trim().max(200).nullable().optional(),

  metaDescription: z.string().trim().max(10000).nullable().optional(),

  isPublished: z.boolean().optional(),
};

// Create Page
export const createPageSchema = z.object({
  body: z.object({
    slug: pageFields.slug,
    title: pageFields.title,
    metaTitle: pageFields.metaTitle,
    metaDescription: pageFields.metaDescription,
    isPublished: pageFields.isPublished,
  }),

  params: z.object({}),
  query: z.object({}),
});

// Update Page
export const updatePageSchema = z.object({
  body: z
    .object({
      ...pageFields,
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
