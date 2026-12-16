import type { Context } from "hono";
import { cors } from "hono/cors";
import type { AppEnv } from "../types/env";

export const corsMiddleware = cors({
  origin: (origin, c: Context<AppEnv>) => {
    const allowed = [
      c.env.FRONTEND_URL,
      "http://localhost:3000",
      "http://localhost:3001",
      "http://192.168.0.109:3000"
    ].filter(Boolean);

    if (!origin) return undefined;
    return allowed.includes(origin) ? origin : undefined;
  },
  allowHeaders: ["Content-Type", "Authorization"],
  allowMethods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  credentials: true,
});
