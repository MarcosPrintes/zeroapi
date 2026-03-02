import request from "supertest";

import { app } from "../app";

describe("GET /health", () => {
  it("returns the standard success contract", async () => {
    const response = await request(app).get("/health");

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({
      message: "Service is healthy",
      code: "HEALTH_OK",
      data: {
        status: "ok",
      },
    });
    expect(typeof response.body.requestId).toBe("string");
    expect(response.body.requestId.length).toBeGreaterThan(0);
  });
});
