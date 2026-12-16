import { Hono } from "hono";
import { vValidator } from "@hono/valibot-validator";
import { eq, user, type User } from "@repo/db";
import { CreateUserSchema, UpdateUserSchema } from "@repo/validator";
import type { AppEnv } from "../../types/env";
import { AppError } from "../../utils/app-error";
import { sendSuccess } from "../../utils/response";

// Reference starter route
export const usersRoute = new Hono<AppEnv>()
  .get("/", async (c) => {
    const db = c.get("db");
    const users = await db.select().from(user);
    return sendSuccess<User[]>(c, users, "Users fetched successfully");
  })
  .get("/:id", async (c) => {
    const db = c.get("db");
    const id = c.req.param("id");
    const foundUser = await db.select().from(user).where(eq(user.id, id)).get();

    if (!foundUser) {
      throw new AppError(404, "User not found");
    }

    return sendSuccess<User>(c, foundUser, "User fetched successfully");
  })
  .post("/", vValidator("json", CreateUserSchema), async (c) => {
    const db = c.get("db");
    const body = c.req.valid("json");
    const now = new Date();

    const createdUser = await db
      .insert(user)
      .values({
        id: crypto.randomUUID(),
        name: body.name,
        email: body.email,
        emailVerified: false,
        createdAt: now,
        updatedAt: now,
      })
      .returning()
      .get();

    return sendSuccess<User>(c, createdUser, "User created successfully", 201);
  })
  .patch("/:id", vValidator("json", UpdateUserSchema), async (c) => {
    const db = c.get("db");
    const id = c.req.param("id");
    const body = c.req.valid("json");

    const updatedUser = await db
      .update(user)
      .set({
        ...body,
        updatedAt: new Date(),
      })
      .where(eq(user.id, id))
      .returning()
      .get();

    if (!updatedUser) {
      throw new AppError(404, "User not found");
    }

    return sendSuccess<User>(c, updatedUser, "User updated successfully");
  })
  .delete("/:id", async (c) => {
    const db = c.get("db");
    const id = c.req.param("id");

    const deletedUser = await db
      .delete(user)
      .where(eq(user.id, id))
      .returning()
      .get();

    if (!deletedUser) {
      throw new AppError(404, "User not found");
    }

    return sendSuccess<{ id: string }>(
      c,
      { id: deletedUser.id },
      "User deleted successfully",
    );
  });
