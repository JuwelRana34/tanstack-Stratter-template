import { createMiddleware } from "hono/factory";
import { createDb } from "@repo/db";
import { createAuth } from "@repo/auth/server";
import type { AppEnv } from "../types/env";

export const injectContext = createMiddleware<AppEnv>(async (c, next) => {
  const db = createDb(c.env.DB);
  const auth = createAuth({
    DB: c.env.DB,
    BETTER_AUTH_SECRET: c.env.BETTER_AUTH_SECRET,
    BETTER_AUTH_URL: c.env.BETTER_AUTH_URL,
    FRONTEND_URL: c.env.FRONTEND_URL,
  });

  c.set("db", db);
  c.set("auth", auth);
  await next();
});