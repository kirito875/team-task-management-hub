import { Request, Response, NextFunction } from "express";
import { taskSchema } from "./validators";

export const validateTask = (req: Request, res: Response, next: NextFunction) => {
  const result = taskSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      errors: result.error.format()
    });
  }

  next();
};

export const requireDeleteHeader = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (req.headers["x-delete-auth"] !== "admin-secret") {
    return res.status(403).json({
      success: false,
      message: "Unauthorized"
    });
  }
  next();
};

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  res.status(500).json({
    success: false,
    message: err.message
  });
};