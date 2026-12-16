import { Hono } from "hono";
import type { AppEnv } from "../../types/env";
import { sendSuccess } from "../../utils/response";

export const healthRoutes = new Hono<AppEnv>().get("/", (c) => {
  return sendSuccess(c, {
    status: "healthy",
    timestamp: new Date().toISOString(),
  });
});