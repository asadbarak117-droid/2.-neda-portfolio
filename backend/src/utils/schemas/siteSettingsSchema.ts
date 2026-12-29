import { z } from "zod";

// JSON objects stored in PostgreSQL JSONB columns
const jsonObjectSchema = z.record(z.string(), z.unknown());

// Shared site settings fields
const siteSettingsFields = {
  siteName: z.string().trim().min(1).max(150),

  tagline: z.string().trim().max(255).nullable().optional(),

  logoUrl: z.string().trim().max(2048).nullable().optional(),

  faviconUrl: z.string().trim().max(2048).nullable().optional(),

  contactEmail: z.string().trim().email().nullable().optional(),

  themeSettings: jsonObjectSchema.optional(),

  seoDefaults: jsonObjectSchema.optional(),
};

// Update Site Settings
export const updateSiteSettingsSchema = z.object({
  body: z
    .object({
      ...siteSettingsFields,
    })
    .partial()
    .refine((data) => Object.keys(data).length > 0, {
      message: "At least one setting must be provided.",
    }),

  params: z.object({}),
  query: z.object({}),
});
