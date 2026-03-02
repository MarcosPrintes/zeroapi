import { type NextFunction, type Request, type Response } from "express";

import { type ApiErrorResponse } from "../domain/contracts/api-response";
import { logger } from "../utils/logger";

export function errorMiddleware(
  error: unknown,
  _req: Request,
  res: Response,
  next: NextFunction
): Response<ApiErrorResponse> {
  void next;

  const message = error instanceof Error ? error.message : "Internal server error";
  const requestId = String(res.locals.requestId ?? "unknown");

  logger.error(
    {
      requestId,
      error,
    },
    "Unhandled error"
  );

  return res.status(500).json({
    requestId,
    message,
    code: "INTERNAL_SERVER_ERROR",
    data: null,
  });
}
