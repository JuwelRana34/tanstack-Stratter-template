import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { createDb, schema } from "@repo/db";

export interface AuthEnv {
  DB: D1Database;
  BETTER_AUTH_SECRET: string;
  BETTER_AUTH_URL: string;
  FRONTEND_URL: string;
}

export const createAuth = (env: AuthEnv) => {
  const db = createDb(env.DB);

  return betterAuth({
    baseURL: env.BETTER_AUTH_URL,
    secret: env.BETTER_AUTH_SECRET,
    trustedOrigins: [env.FRONTEND_URL, "http://192.168.0.109:3000"],
    database: drizzleAdapter(db, {
      provider: "sqlite",
      schema,
    }),
    emailAndPassword: {
      enabled: true,
      async sendResetPassword({ user, url }) {
        // এখানে আপনার ইমেইল সার্ভিস (Resend / Brevo / Nodemailer) কল করুন
        console.log({
          to: user.email,
          subject: "Reset your password",
          html: `
          <p>Hi ${user.name || "User"},</p>
          <p>Click the link below to reset your password:</p>
          <a href="${url}">Reset Password</a>
        `,
        });
      },
    },
  });
};

export type Auth = ReturnType<typeof createAuth>;
export type Session = Auth["$Infer"]["Session"];
