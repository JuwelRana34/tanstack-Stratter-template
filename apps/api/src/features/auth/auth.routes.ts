import { Hono } from "hono";
import type { AppEnv } from "../../types/env";

export const authRoutes = new Hono<AppEnv>().on(["GET", "POST"], "/*", (c) => {
  return c.get("auth").handler(c.req.raw);
});