import { randomUUID } from "node:crypto";
import { type NextFunction, type Request, type Response } from "express";

export function requestContextMiddleware(_req: Request, res: Response, next: NextFunction): void {
  res.locals.requestId = randomUUID();
  next();
}
