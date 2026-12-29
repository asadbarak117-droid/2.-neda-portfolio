import { z } from "zod";

// Shared social link fields
const socialLinkFields = {
  platform: z.string().trim().min(1).max(100),

  label: z.string().trim().max(150).nullable().optional(),

  url: z.string().trim().url().max(2048),

  iconName: z.string().trim().max(100).nullable().optional(),

  sortOrder: z.number().int().min(0).optional(),

  isVisible: z.boolean().optional(),
};

// Create Social Link
export const createSocialLinkSchema = z.object({
  body: z.object({
    platform: socialLinkFields.platform,
    label: socialLinkFields.label,
    url: socialLinkFields.url,
    iconName: socialLinkFields.iconName,
    sortOrder: socialLinkFields.sortOrder,
    isVisible: socialLinkFields.isVisible,
  }),

  params: z.object({}),
  query: z.object({}),
});

// Update Social Link
export const updateSocialLinkSchema = z.object({
  body: z
    .object({
      ...socialLinkFields,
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
