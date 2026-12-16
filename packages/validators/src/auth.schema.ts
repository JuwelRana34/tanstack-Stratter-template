import * as v from "valibot";

export const LoginSchema = v.object({
  email: v.pipe(
    v.string("ইমেইল দিন"),
    v.trim(),
    v.email("সঠিক ইমেইল ঠিকানা দিন")
  ),
  password: v.pipe(
    v.string("পাসওয়ার্ড দিন"),
    v.minLength(8, "পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে")
  ),
});

export const RegisterSchema = v.object({
  name: v.pipe(
    v.string("নাম দিন"),
    v.trim(),
    v.minLength(2, "নাম কমপক্ষে ২ অক্ষরের হতে হবে"),
    v.maxLength(100, "নাম ১০০ অক্ষরের বেশি হতে পারবে না")
  ),
  email: v.pipe(
    v.string("ইমেইল দিন"),
    v.trim(),
    v.email("সঠিক ইমেইল ঠিকানা দিন")
  ),
  password: v.pipe(
    v.string("পাসওয়ার্ড দিন"),
    v.minLength(8, "পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে")
  ),
});

export const ForgotPasswordSchema = v.object({
  email: v.pipe(v.string(), v.email("সঠিক ইমেইল ঠিকানা দিন")),
});

export const ResetPasswordSchema = v.pipe(
  v.object({
    newPassword: v.pipe(
      v.string(),
      v.minLength(8, "কমপক্ষে ৮ অক্ষরের হতে হবে"),
    ),
    confirmPassword: v.string(),
  }),
  v.forward(
    v.partialCheck(
      [["newPassword"], ["confirmPassword"]],
      (input) => input.newPassword === input.confirmPassword,
      "পাসওয়ার্ড দুটি মিলছে না",
    ),
    ["confirmPassword"],
  ),
);

export type LoginInput = v.InferOutput<typeof LoginSchema>;
export type RegisterInput = v.InferOutput<typeof RegisterSchema>;
export type ForgotPasswordInput = v.InferOutput<typeof ForgotPasswordSchema>;
export type ResetPasswordInput = v.InferOutput<typeof ResetPasswordSchema>;
