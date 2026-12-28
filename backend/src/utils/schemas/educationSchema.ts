import { z } from "zod";

// Validate a real ISO date in YYYY-MM-DD format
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

// Shared education fields
const educationFields = {
  institution: z.string().trim().min(1).max(200),

  qualification: z.string().trim().max(200).nullable().optional(),

  fieldOfStudy: z.string().trim().max(200).nullable().optional(),

  description: z.string().trim().nullable().optional(),

  startDate: dateSchema.nullable().optional(),

  endDate: dateSchema.nullable().optional(),

  isCurrent: z.boolean().optional(),

  sortOrder: z.number().int().min(0).optional(),
};

// Validate date order when both dates are provided
const validateDateOrder = (
  data: {
    startDate?: string | null;
    endDate?: string | null;
  },
  context: z.RefinementCtx,
) => {
  if (data.startDate && data.endDate && data.endDate < data.startDate) {
    context.addIssue({
      code: "custom",
      path: ["endDate"],
      message: "End date cannot be earlier than start date.",
    });
  }
};

// Create Education
export const createEducationSchema = z.object({
  body: z
    .object({
      institution: educationFields.institution,
      qualification: educationFields.qualification,
      fieldOfStudy: educationFields.fieldOfStudy,
      description: educationFields.description,
      startDate: educationFields.startDate,
      endDate: educationFields.endDate,
      isCurrent: educationFields.isCurrent,
      sortOrder: educationFields.sortOrder,
    })
    .superRefine(validateDateOrder),

  params: z.object({}),
  query: z.object({}),
});

// Update Education
export const updateEducationSchema = z.object({
  body: z
    .object({
      ...educationFields,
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
