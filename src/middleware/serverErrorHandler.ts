import { Request, Response, NextFunction } from "express";

// Middleware to handle server errors
export const serverErrorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  res.status(err.statusCode || 500).json({
    message: err.message || "Internal Server Error",
  });

};