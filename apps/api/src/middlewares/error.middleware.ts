import type { ErrorHandler, NotFoundHandler } from "hono";
import { HTTPException } from "hono/http-exception";
import type { AppEnv } from "../types/env";

export const notFoundHandler: NotFoundHandler<AppEnv> = (c) => {
  return c.json({ success: false, message: "Route not found" }, 404);
};

export const globalErrorHandler: ErrorHandler<AppEnv> = (err, c) => {
  if (err instanceof HTTPException) {
    return c.json({ success: false, message: err.message }, err.status);
  }

  console.error("Unhandled API Error:", err);
  return c.json({ success: false, message: "Internal Server Error" }, 500);
};