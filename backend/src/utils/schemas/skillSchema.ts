import { z } from "zod";

// Shared skill fields
const skillFields = {
  name: z.string().trim().min(1).max(120),

  category: z.string().trim().max(100).nullable().optional(),

  proficiency: z.number().int().min(0).max(100).nullable().optional(),

  iconUrl: z.string().trim().max(2048).nullable().optional(),

  sortOrder: z.number().int().min(0).optional(),

  isVisible: z.boolean().optional(),
};

// Create Skill
export const createSkillSchema = z.object({
  body: z.object({
    name: skillFields.name,
    category: skillFields.category,
    proficiency: skillFields.proficiency,
    iconUrl: skillFields.iconUrl,
    sortOrder: skillFields.sortOrder,
    isVisible: skillFields.isVisible,
  }),

  params: z.object({}),
  query: z.object({}),
});

// Update Skill
export const updateSkillSchema = z.object({
  body: z
    .object({
      ...skillFields,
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
