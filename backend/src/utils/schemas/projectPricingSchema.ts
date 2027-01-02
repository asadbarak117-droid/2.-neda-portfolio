import { z } from "zod";

const projectPricingFields = {
  title: z.string().trim().min(2).max(200),

  slug: z
    .string()
    .trim()
    .min(2)
    .max(200)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),

  category: z.string().trim().min(2).max(150),

  description: z.string().trim().min(5).max(10000),

  price: z.number().min(0).max(99999999.99),

  currency: z.string().trim().min(3).max(10).optional(),

  imageUrl: z.string().url().max(2048).nullable().optional(),

  features: z.array(z.string().trim().min(1).max(200)).max(30).optional(),

  status: z.enum(["draft", "published", "archived"]).optional(),

  sortOrder: z.number().int().min(0).optional(),
};

export const createProjectPricingSchema = z.object({
  body: z.object(projectPricingFields),
  params: z.object({}),
  query: z.object({}),
});

export const updateProjectPricingSchema = z.object({
  body: z
    .object(projectPricingFields)
    .partial()
    .refine((data) => Object.keys(data).length > 0, {
      message: "At least one field must be provided.",
    }),
  params: z.object({
    id: z.string().regex(/^[1-9]\d*$/),
  }),
  query: z.object({}),
});
