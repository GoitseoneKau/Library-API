import { Request, Response, NextFunction } from "express";
import { validationResult } from "express-validator";

// Middleware to validate input and handle validation errors
export const validateInput = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: "Validation failed",
      errors: errors.array().map(err => ({
        field: err.type,
        message: err.msg,
      })),
    });
  }

  next();
};
