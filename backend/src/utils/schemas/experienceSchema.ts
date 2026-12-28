import { z } from "zod";

// Validate real ISO dates in YYYY-MM-DD format
const dateSchema = z
  .string()
  .trim()
  .regex(/^\d{4}-\d{2}-\d{2}$/, {
    message: "Date must use YYYY-MM-DD format.",
  })
  .refine(
    (value) => {
      const date = new Date(`${value}T00:00:00.000Z`);

      return (
        !Number.isNaN(date.getTime()) &&
        date.toISOString().slice(0, 10) === value
      );
    },
    {
      message: "Invalid calendar date.",
    },
  );

// Shared experience fields
const experienceFields = {
  company: z.string().trim().min(1).max(200),

  jobTitle: z.string().trim().min(1).max(200),

  employmentType: z.string().trim().max(50).nullable().optional(),

  description: z.string().trim().nullable().optional(),

  startDate: dateSchema.nullable().optional(),

  endDate: dateSchema.nullable().optional(),

  isCurrent: z.boolean().optional(),

  sortOrder: z.number().int().min(0).optional(),
};

// Check date order
const validateDateOrder = (
  data: {
    startDate?: string | null;
    endDate?: string | null;
  },
  context: z.RefinementCtx,
): void => {
  if (data.startDate && data.endDate && data.endDate < data.startDate) {
    context.addIssue({
      code: "custom",
      path: ["endDate"],
      message: "End date cannot be earlier than start date.",
    });
  }
};

// Create Experience
export const createExperienceSchema = z.object({
  body: z
    .object({
      company: experienceFields.company,
      jobTitle: experienceFields.jobTitle,
      employmentType: experienceFields.employmentType,
      description: experienceFields.description,
      startDate: experienceFields.startDate,
      endDate: experienceFields.endDate,
      isCurrent: experienceFields.isCurrent,
      sortOrder: experienceFields.sortOrder,
    })
    .superRefine(validateDateOrder),

  params: z.object({}),
  query: z.object({}),
});

// Update Experience
export const updateExperienceSchema = z.object({
  body: z
    .object({
      ...experienceFields,
    })
    .partial()
    .refine((data) => Object.keys(data).length > 0, {
      message: "At least one field must be provided.",
    })
    .superRefine(validateDateOrder),

  params: z.object({
    id: z.string().regex(/^[1-9]\d*$/),
  }),

  query: z.object({}),
});
