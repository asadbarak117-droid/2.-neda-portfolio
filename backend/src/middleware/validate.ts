import { Request, Response, NextFunction, RequestHandler } from "express";

import { ZodType } from "zod";

export const validate = (schema: ZodType): RequestHandler => {
  return (req: Request, res: Response, next: NextFunction): void => {
    // Validate body, params and query
    const result = schema.safeParse({
      body: req.body,
      params: req.params,
      query: req.query,
    });

    // Return validation errors
    if (!result.success) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });

      return;
    }

    // Use validated and sanitized request body
    const parsedData = result.data as {
      body?: unknown;
    };

    if (parsedData.body !== undefined) {
      req.body = parsedData.body;
    }

    next();
  };
};
