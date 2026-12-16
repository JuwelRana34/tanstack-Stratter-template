import { Hono } from "hono";
import type { AppEnv } from "./types/env";
import { corsMiddleware } from "./config/cors";
import { injectContext } from "./middlewares/context.middleware";
import { globalErrorHandler, notFoundHandler } from "./middlewares/error.middleware";
import { authRoutes } from "./features/auth/auth.routes";
import { healthRoutes } from "./features/health/health.routes";
import { secureHeaders } from "hono/secure-headers";
import { usersRoute } from "./features/users/user.api.routes";

const app = new Hono<AppEnv>().basePath("/api");

// ১. গ্লোবাল মিডলওয়্যার
app.use("*", corsMiddleware);
app.use("*", injectContext);
app.use(
  "*",
  secureHeaders({
    xFrameOptions: false,
    xXssProtection: false,
  }),
);

// ২. ফিচার রাউট (চেইন ছাড়াই পরিষ্কারভাবে আলাদা লাইনে)
app.route("/auth", authRoutes);
app.route("/health", healthRoutes);
app.route("/users", usersRoute); // FIXME: "This is a temporary route, you can replace it with your own logic"

// ভবিষ্যতে স্কুল প্রোজেক্টের ফিচারগুলো ঠিক এভাবে এক লাইন করে যোগ করবেন:
// app.route("/notices", noticeRoutes);
// app.route("/students", studentRoutes);
// app.route("/results", resultRoutes);

// ৩. গ্লোবাল এরর ও 404 হ্যান্ডলার
app.notFound(notFoundHandler);
app.onError(globalErrorHandler);

export default app;