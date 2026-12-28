import { z } from "zod";

const projectFields = {
  title: z.string().trim().min(2).max(200),

  slug: z
    .string()
    .trim()
    .min(2)
    .max(200)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),

  summary: z.string().trim().max(1000).nullable().optional(),

  description: z.string().trim().max(10000).nullable().optional(),

  coverImageUrl: z.string().url().max(2048).nullable().optional(),

  liveUrl: z.string().url().max(2048).nullable().optional(),

  repositoryUrl: z.string().url().max(2048).nullable().optional(),

  technologies: z.array(z.string().trim().min(1).max(100)).max(30).optional(),

  status: z.enum(["draft", "published", "archived"]).optional(),

  isFeatured: z.boolean().optional(),

  sortOrder: z.number().int().min(0).optional(),
};

export const createProjectSchema = z.object({
  body: z.object({
    title: projectFields.title,
    slug: projectFields.slug,
    summary: projectFields.summary,
    description: projectFields.description,
    coverImageUrl: projectFields.coverImageUrl,
    liveUrl: projectFields.liveUrl,
    repositoryUrl: projectFields.repositoryUrl,
    technologies: projectFields.technologies,
    status: projectFields.status,
    isFeatured: projectFields.isFeatured,
    sortOrder: projectFields.sortOrder,
  }),
  params: z.object({}),
  query: z.object({}),
});

export const updateProjectSchema = z.object({
  body: z
    .object({
      ...projectFields,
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
