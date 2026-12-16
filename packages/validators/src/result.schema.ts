import * as v from "valibot";

export const ResultSearchSchema = v.object({
  className: v.pipe(v.string(), v.nonEmpty("শ্রেণি নির্বাচন করুন")),
  examName: v.pipe(v.string(), v.nonEmpty("পরীক্ষা নির্বাচন করুন")),
  roll: v.pipe(v.string(), v.nonEmpty("রোল নম্বর দিন")),
});

export type ResultSearchInput = v.InferOutput<typeof ResultSearchSchema>;
