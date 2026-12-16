import * as v from "valibot";

export const CreateUserSchema = v.object({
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
});

export const UpdateUserSchema = v.partial(CreateUserSchema);

export type CreateUserInput = v.InferOutput<typeof CreateUserSchema>;
export type UpdateUserInput = v.InferOutput<typeof UpdateUserSchema>;
