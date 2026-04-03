import { type Request, type Response } from "express";

import { type ApiSuccessResponse } from "../domain/contracts/api-response";

interface HealthPayload {
  status: "ok";
}

export async function healthController(
  _req: Request,
  res: Response
): Promise<Response<ApiSuccessResponse<HealthPayload>>> {
  console.log("====> healthController");
  return res.status(200).json({
    requestId: String(res.locals.requestId ?? "unknown"),
    message: "Service is healthy",
    code: "HEALTH_OK",
    data: {
      status: "ok",
    },
  });
}
