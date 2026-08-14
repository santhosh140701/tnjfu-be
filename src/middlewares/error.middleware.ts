import { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/api-error.js";
import { env } from "../config/env.js";
import { logger } from "../utils/logger.js";
import { ZodError } from "zod";

export const errorMiddleware = (err: any, req: Request, res: Response, next: NextFunction) => {
  let error = err;

  if (error instanceof ZodError) {
    const formattedErrors = error.issues.map((e: any) => ({
      field: e.path.join("."),
      message: e.message,
    }));
    error = new ApiError(400, "Validation Error", true, formattedErrors);
  } else if (!(error instanceof ApiError)) {
    const statusCode = error.statusCode || 500;
    const message = error.message || "Internal Server Error";
    error = new ApiError(statusCode, message, false, [], err.stack);
  }

  const { statusCode, message, isOperational, errors } = error as ApiError;

  if (!isOperational) {
    logger.error(err);
  }

  const response: any = {
    success: false,
    message,
  };

  if (errors && errors.length > 0) {
    response.errors = errors;
  }

  if (env.NODE_ENV === "development") {
    response.stack = err.stack;
  }

  res.status(statusCode).json(response);
};
