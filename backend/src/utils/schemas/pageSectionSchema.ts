import { z } from "zod";

// Page ID can arrive as a PostgreSQL bigint string
// or as a safe positive JavaScript integer.
const positiveIdSchema = z.union([
  z.string().regex(/^[1-9]\d*$/, {
    message: "Page ID must be a positive integer.",
  }),
  z.number().int().positive().max(Number.MAX_SAFE_INTEGER).transform(String),
]);

// JSON objects stored in PostgreSQL JSONB columns
const jsonObjectSchema = z.record(z.string(), z.unknown());

// Shared section fields
const pageSectionFields = {
  sectionKey: z.string().trim().min(1).max(100),

  title: z.string().trim().max(200).nullable().optional(),

  content: jsonObjectSchema.optional(),

  designSettings: jsonObjectSchema.optional(),

  isVisible: z.boolean().optional(),

  sortOrder: z.number().int().min(0).optional(),
};

// Create Page Section
export const createPageSectionSchema = z.object({
  body: z.object({
    pageId: positiveIdSchema,
    sectionKey: pageSectionFields.sectionKey,
    title: pageSectionFields.title,
    content: pageSectionFields.content,
    designSettings: pageSectionFields.designSettings,
    isVisible: pageSectionFields.isVisible,
    sortOrder: pageSectionFields.sortOrder,
  }),

  params: z.object({}),
  query: z.object({}),
});

// Update Page Section
export const updatePageSectionSchema = z.object({
  body: z
    .object({
      ...pageSectionFields,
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
