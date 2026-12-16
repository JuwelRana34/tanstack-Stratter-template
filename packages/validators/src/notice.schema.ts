import * as v from "valibot";

export const CreateNoticeSchema = v.object({
  title: v.pipe(
    v.string("নোটিশের শিরোনাম দিন"),
    v.trim(),
    v.minLength(5, "শিরোনাম কমপক্ষে ৫ অক্ষরের হতে হবে"),
    v.maxLength(300, "শিরোনাম ৩০০ অক্ষরের বেশি হতে পারবে না")
  ),
  description: v.optional(v.pipe(v.string(), v.trim())),
  category: v.picklist(
    ["general", "exam", "admission", "holiday"],
    "সঠিক ক্যাটাগরি নির্বাচন করুন"
  ),
  attachmentUrl: v.optional(v.pipe(v.string(), v.url("সঠিক ফাইল লিংক দিন"))),
});

export const UpdateNoticeSchema = v.partial(CreateNoticeSchema);

export type CreateNoticeInput = v.InferOutput<typeof CreateNoticeSchema>;
export type UpdateNoticeInput = v.InferOutput<typeof UpdateNoticeSchema>;