import { Request, Response, NextFunction } from 'express';
import { sendError } from '../utils/apiResponse';
import { env } from '../config/env';

export class AppError extends Error {
  statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    this.name = 'AppError';
  }
}

export const notFound = (req: Request, res: Response): void => {
  sendError(res, 404, `Route not found: ${req.originalUrl}`);
};

export const errorHandler = (
  err: Error | AppError,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  console.error('Error:', err);

  if (err.name === 'ValidationError') {
    sendError(res, 400, err.message);
    return;
  }

  if (err.name === 'CastError') {
    sendError(res, 400, 'Invalid resource ID');
    return;
  }

  if ((err as { code?: number }).code === 11000) {
    sendError(res, 409, 'Duplicate field value entered');
    return;
  }

  const statusCode = err instanceof AppError ? err.statusCode : 500;
  const message =
    err instanceof AppError
      ? err.message
      : env.nodeEnv === 'production'
        ? 'Internal server error'
        : err.message;

  sendError(res, statusCode, message);
};
