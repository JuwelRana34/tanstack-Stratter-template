import { createMiddleware } from "hono/factory";
import type { AppEnv } from "../types/env";
import { AppError } from "../utils/app-error";

export const requireAuth = createMiddleware<AppEnv>(async (c, next) => {
  const sessionData = await c.get("auth").api.getSession({
    headers: c.req.raw.headers,
  });

  if (!sessionData) {
    throw new AppError(401, "Unauthorized: Please login first");
  }

  c.set("user", sessionData.user);
  c.set("session", sessionData.session);
  await next();
});