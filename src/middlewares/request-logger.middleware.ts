import { type NextFunction, type Request, type Response } from "express";

import { logger } from "../utils/logger";

export function requestLoggerMiddleware(req: Request, res: Response, next: NextFunction): void {
  const start = Date.now();
  const requestId = String(res.locals.requestId ?? "unknown");

  logger.info(
    {
      requestId,
      method: req.method,
      path: req.path,
    },
    "Request started"
  );

  res.on("finish", () => {
    const durationMs = Date.now() - start;

    logger.info(
      {
        requestId,
        method: req.method,
        path: req.path,
        statusCode: res.statusCode,
        durationMs,
      },
      "Request finished"
    );
  });

  next();
}
