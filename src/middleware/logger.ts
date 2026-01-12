import { Request, Response, NextFunction } from "express";

// Simple logger middleware that logs the HTTP method and URL of each request
export const logger = (req: Request, res: Response, next: NextFunction) => {
  console.log(`${req.method} ${req.url}`);
  next();
};