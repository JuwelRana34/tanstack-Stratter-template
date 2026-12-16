import { createFileRoute } from '@tanstack/react-router'
import { useForm } from '@tanstack/react-form'
import { useRef, useState } from 'react'
import { useReactToPrint } from 'react-to-print'
import {
  Award,
  CheckCircle2,
  FileCheck2,
  GraduationCap,
  Printer,
  RotateCcw,
  Search,
  ShieldCheck,
  XCircle,
} from 'lucide-react'
import { ResultSearchSchema, type ResultSearchInput } from '@repo/validator'
import { Button } from '#/components/ui/button.tsx'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '#/components/ui/card.tsx'
import { Field, FieldGroup, FieldLabel } from '#/components/ui/field.tsx'
import { FormInput } from '#/components/shared/form-input.tsx'

export const Route = createFileRoute('/_public/result/')({
  component: ResultsPage,
})

interface SubjectResult {
  code: string
  name: string
  written: number
  mcq: number
  practical?: number
  total: number
  grade: string
  point: string
}

interface StudentResult {
  studentName: string
  fatherName: string
  motherName: string
  roll: string
  regNo: string
  className: string
  group: string
  section: string
  examName: string
  session: string
  totalMarks: number
  gpa: string
  grade: string
  meritPosition: string
  status: 'PASSED' | 'FAILED'
  publishedAt: string
  subjects: SubjectResult[]
}

const MOCK_RESULTS: Record<string, StudentResult> = {
  '101': {
    studentName: 'তানভীর আহমেদ',
    fatherName: 'মোঃ আব্দুর রহমান',
    motherName: 'মোছাঃ ফাতেমা বেগম',
    roll: '101',
    regNo: '2026104589',
    className: 'Class 10',
    group: 'Science',
    section: 'A (Padma)',
    examName: 'Annual Examination - 2026',
    session: '2026',
    totalMarks: 512,
    gpa: '4.92',
    grade: 'A',
    meritPosition: '3rd',
    status: 'PASSED',
    publishedAt: '১০ ডিসেম্বর, ২০২৬',
    subjects: [
      {
        code: '101',
        name: 'Bangla 1st & 2nd Paper',
        written: 58,
        mcq: 26,
        total: 84,
        grade: 'A+',
        point: '5.00',
      },
      {
        code: '107',
        name: 'English 1st & 2nd Paper',
        written: 78,
        mcq: 0,
        total: 78,
        grade: 'A',
        point: '4.00',
      },
      {
        code: '109',
        name: 'General Mathematics',
        written: 64,
        mcq: 28,
        total: 92,
        grade: 'A+',
        point: '5.00',
      },
      {
        code: '136',
        name: 'Physics',
        written: 42,
        mcq: 21,
        practical: 23,
        total: 86,
        grade: 'A+',
        point: '5.00',
      },
      {
        code: '137',
        name: 'Chemistry',
        written: 41,
        mcq: 20,
        practical: 24,
        total: 85,
        grade: 'A+',
        point: '5.00',
      },
      {
        code: '138',
        name: 'Biology',
        written: 43,
        mcq: 21,
        practical: 23,
        total: 87,
        grade: 'A+',
        point: '5.00',
      },
    ],
  },
  '102': {
    studentName: 'রাফি হাসান',
    fatherName: 'মোঃ সাইফুল ইসলাম',
    motherName: 'মোছাঃ রোকেয়া খাতুন',
    roll: '102',
    regNo: '2026104590',
    className: 'Class 10',
    group: 'Science',
    section: 'A (Padma)',
    examName: 'Annual Examination - 2026',
    session: '2026',
    totalMarks: 342,
    gpa: '0.00',
    grade: 'F',
    meritPosition: 'N/A',
    status: 'FAILED',
    publishedAt: '১০ ডিসেম্বর, ২০২৬',
    subjects: [
      {
        code: '101',
        name: 'Bangla 1st & 2nd Paper',
        written: 48,
        mcq: 20,
        total: 68,
        grade: 'A-',
        point: '3.50',
      },
      {
        code: '107',
        name: 'English 1st & 2nd Paper',
        written: 62,
        mcq: 0,
        total: 62,
        grade: 'B',
        point: '3.00',
      },
      {
        code: '109',
        name: 'General Mathematics',
        written: 18,
        mcq: 11,
        total: 29,
        grade: 'F',
        point: '0.00',
      },
      {
        code: '136',
        name: 'Physics',
        written: 34,
        mcq: 18,
        practical: 22,
        total: 74,
        grade: 'A',
        point: '4.00',
      },
    ],
  },
}

function ResultsPage() {
  const [result, setResult] = useState<StudentResult | null>(null)
  const [notFound, setNotFound] = useState(false)

  const printRef = useRef<HTMLDivElement>(null)

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: result
      ? `Marksheet-${result.roll}-${result.session}`
      : 'Academic-Marksheet',
    pageStyle: `
      @page {
        size: A4 portrait;
        margin: 0mm !important;
      }
      @media print {
        html, body {
          margin: 0 !important;
          padding: 6mm 8mm !important;
          width: 210mm !important;
          height: 297mm !important;
          background: #ffffff !important;
          color: #000000 !important;
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
      }
    `,
  })

  const form = useForm({
    defaultValues: {
      className: '10',
      examName: 'annual-2026',
      roll: '101',
    } satisfies ResultSearchInput,
    validators: {
      onSubmit: ResultSearchSchema,
    },
    onSubmit: async ({ value }) => {
      const found = MOCK_RESULTS[value.roll.trim()]
      if (found) {
        setResult(found)
        setNotFound(false)
      } else {
        setResult(null)
        setNotFound(true)
      }
    },
  })

  const handleReset = () => {
    form.reset()
    setResult(null)
    setNotFound(false)
  }

  return (
    <div className="bg-surface-gradient min-h-[calc(100vh-4rem)]">
      <div className="container-wrapper section-padding">
        {/* অফিসিয়াল গ্র্যাডিয়েন্ট হেডার */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-subtle-gradient border border-primary/20 text-primary text-xs font-semibold tracking-wide uppercase">
            <GraduationCap className="size-4" />
            <span>Official Result Portal</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight">
            একাডেমিক পরীক্ষার{' '}
            <span className="text-brand-gradient">ফলাফল ও নম্বরপত্র</span>
          </h1>
          <p className="text-muted-foreground text-sm">
            অনলাইন ভেরিফাইড একাডেমিক ট্রান্সক্রিপ্ট দেখতে শ্রেণি, পরীক্ষা এবং
            রোল নম্বর প্রদান করুন (ডেমো রোল: 101 বা 102)
          </p>
        </div>

        {/* সার্চ ফর্ম */}
        <Card className="max-w-4xl mx-auto shadow-sm border-primary/15">
          <CardHeader className="border-b bg-subtle-gradient pb-4">
            <CardTitle className="text-base flex items-center gap-2">
              <FileCheck2 className="size-4 text-primary" />
              শিক্ষার্থীর তথ্য দিয়ে অনুসন্ধান করুন
            </CardTitle>
            <CardDescription>
              সকল তথ্য সঠিকভাবে নির্বাচন করে "ফলাফল দেখুন" বাটনে ক্লিক করুন
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <form
              onSubmit={(e) => {
                e.preventDefault()
                e.stopPropagation()
                form.handleSubmit()
              }}
            >
              <FieldGroup className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <form.Field
                  name="className"
                  children={(field) => (
                    <Field>
                      <FieldLabel htmlFor={field.name}>
                        শ্রেণি (Class)
                      </FieldLabel>
                      <select
                        id={field.name}
                        value={field.state.value}
                        onChange={(e) => field.handleChange(e.target.value)}
                        className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                      >
                        <option value="6">Class 6 (ষষ্ঠ শ্রেণি)</option>
                        <option value="7">Class 7 (সপ্তম শ্রেণি)</option>
                        <option value="8">Class 8 (অষ্টম শ্রেণি)</option>
                        <option value="9">Class 9 (নবম শ্রেণি)</option>
                        <option value="10">Class 10 (দশম শ্রেণি)</option>
                      </select>
                    </Field>
                  )}
                />

                <form.Field
                  name="examName"
                  children={(field) => (
                    <Field>
                      <FieldLabel htmlFor={field.name}>
                        পরীক্ষা (Examination)
                      </FieldLabel>
                      <select
                        id={field.name}
                        value={field.state.value}
                        onChange={(e) => field.handleChange(e.target.value)}
                        className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                      >
                        <option value="half-yearly-2026">
                          Half Yearly Exam - 2026
                        </option>
                        <option value="annual-2026">
                          Annual Examination - 2026
                        </option>
                        <option value="pre-test-2026">
                          Pre-Test Examination - 2026
                        </option>
                      </select>
                    </Field>
                  )}
                />

                <form.Field
                  name="roll"
                  children={(field) => (
                    <FormInput
                      field={field}
                      label="রোল নম্বর (Roll No)"
                      placeholder="যেমন: 101"
                    />
                  )}
                />
              </FieldGroup>

              <div className="mt-5 pt-4 border-t flex items-center justify-end gap-2.5">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleReset}
                  className="gap-1.5"
                >
                  <RotateCcw className="size-4" />
                  রিসেট
                </Button>
                <Button
                  type="submit"
                  className="bg-brand-gradient border-0 gap-2 hover:opacity-95"
                >
                  <Search className="size-4" />
                  ফলাফল দেখুন
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* ফলাফল না পাওয়া গেলে */}
        {notFound && (
          <Card className="max-w-4xl mx-auto border-destructive/40 bg-destructive/5">
            <CardContent className="py-6 flex items-center gap-3 text-destructive">
              <XCircle className="size-5 shrink-0" />
              <div className="text-sm">
                <p className="font-semibold">কোনো ফলাফল পাওয়া যায়নি!</p>
                <p className="text-destructive/80">
                  প্রদত্ত শ্রেণি ও রোল নম্বরটি পুনরায় যাচাই করুন। (ডেমো দেখতে
                  রোল 101 অথবা 102 ব্যবহার করুন)
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* অফিসিয়াল একাডেমিক ট্রান্সক্রিপ্ট */}
        {result && (
          <div className="max-w-4xl mx-auto space-y-3">
            {/* প্রিন্ট অ্যাকশন বার */}
            <div className="flex flex-col gap-2 md:flex-row items-center justify-between bg-background/80 backdrop-blur border border-primary/15 rounded-lg px-4 py-2.5">
              <span className="text-xs text-muted-foreground">
                A4 সাইজ অফিসিয়াল প্রিন্ট বা PDF সংরক্ষণের জন্য পাশের বাটনে
                ক্লিক করুন
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handlePrint()}
                className="gap-2 border-primary/30 hover:bg-primary/5"
              >
                <Printer className="size-4 text-primary" />
                Print Official Marksheet
              </Button>
            </div>

            {/* ✅ প্রিন্টেবল এরিয়া: শুধুমাত্র এই অংশটুকু ১টি A4 পেজে প্রিন্ট হবে */}
            {/* ✅ প্রিন্টেবল এরিয়া: পুরো A4 পেইজ জুড়ে বড় ও স্পষ্টভাবে প্রিন্ট হবে */}
            <div
              ref={printRef}
              className="bg-background rounded-xl overflow-hidden shadow-md border border-primary/20 print:shadow-none print:rounded-none print:border-2 print:border-black print:w-full print:min-h-[283mm] print:flex print:flex-col print:justify-between"
            >
              <div>
                <div className="h-1.5 w-full bg-brand-gradient print:hidden" />

                {/* স্কুল লেটারহেড */}
                <div className="border-b p-6 text-center space-y-1.5 bg-subtle-gradient print:bg-white print:border-black print:py-5 print:space-y-2">
                  <div className="inline-flex items-center justify-center size-12 rounded-full bg-brand-gradient shadow-xs mb-1 print:size-12 print:mb-1 print:bg-none print:text-black print:border-2 print:border-black">
                    <GraduationCap className="size-6 print:size-7" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight uppercase print:text-2xl print:text-black">
                    মর্তুজাপুর উচ্চ বিদ্যালয়
                  </h2>
                  <p className="text-xs sm:text-sm text-muted-foreground print:text-sm print:text-black/80">
                    মর্তুজাপুর, আক্কেলপুর, জয়পুরহাট • EIIN: 121845 • স্থাপিত:
                    ১৯৬৮ ইং
                  </p>
                  <div className="pt-2 print:pt-1.5">
                    <span className="inline-block px-4 py-1 rounded-full border border-primary/20 bg-background text-xs sm:text-sm font-semibold uppercase tracking-wider print:px-5 print:py-1 print:text-sm print:border-black print:text-black">
                      Academic Transcript — {result.examName}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-6 print:p-6 print:space-y-5">
                  {/* শিক্ষার্থীর প্রোফাইল গ্রিড */}
                  <div className="grid grid-cols-1 md:grid-cols-2 print:grid-cols-2 gap-x-8 gap-y-2.5 print:gap-y-2.5 text-sm print:text-sm border rounded-lg p-4 print:p-4 bg-muted/20 print:bg-white print:border-black/50">
                    <div className="flex justify-between border-b pb-1.5 print:pb-1.5 print:border-black/20">
                      <span className="text-muted-foreground print:text-black/75">
                        শিক্ষার্থীর নাম:
                      </span>
                      <span className="font-semibold">
                        {result.studentName}
                      </span>
                    </div>
                    <div className="flex justify-between border-b pb-1.5 print:pb-1.5 print:border-black/20">
                      <span className="text-muted-foreground print:text-black/75">
                        রোল নম্বর:
                      </span>
                      <span className="font-mono font-bold">{result.roll}</span>
                    </div>
                    <div className="flex justify-between border-b pb-1.5 print:pb-1.5 print:border-black/20">
                      <span className="text-muted-foreground print:text-black/75">
                        পিতার নাম:
                      </span>
                      <span className="font-medium">{result.fatherName}</span>
                    </div>
                    <div className="flex justify-between border-b pb-1.5 print:pb-1.5 print:border-black/20">
                      <span className="text-muted-foreground print:text-black/75">
                        রেজিস্ট্রেশন নং:
                      </span>
                      <span className="font-mono">{result.regNo}</span>
                    </div>
                    <div className="flex justify-between border-b pb-1.5 print:pb-1.5 print:border-black/20">
                      <span className="text-muted-foreground print:text-black/75">
                        মাতার নাম:
                      </span>
                      <span className="font-medium">{result.motherName}</span>
                    </div>
                    <div className="flex justify-between border-b pb-1.5 print:pb-1.5 print:border-black/20">
                      <span className="text-muted-foreground print:text-black/75">
                        শ্রেণি ও শাখা:
                      </span>
                      <span className="font-medium">
                        {result.className} ({result.group}) — {result.section}
                      </span>
                    </div>
                    <div className="flex justify-between pt-0.5">
                      <span className="text-muted-foreground print:text-black/75">
                        শিক্ষাবর্ষ:
                      </span>
                      <span className="font-medium">{result.session}</span>
                    </div>
                    <div className="flex justify-between pt-0.5">
                      <span className="text-muted-foreground print:text-black/75">
                        প্রকাশের তারিখ:
                      </span>
                      <span className="font-medium">{result.publishedAt}</span>
                    </div>
                  </div>

                  {/* ফলাফল সারসংক্ষেপ (KPI Summary Strip) */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-3 print:gap-3">
                    <div className="border rounded-lg p-3 print:p-3 text-center bg-subtle-gradient print:bg-gray-50 print:border-black/50">
                      <p className="text-xs print:text-xs text-muted-foreground print:text-black/75">
                        মোট প্রাপ্ত নম্বর
                      </p>
                      <p className="text-lg print:text-xl font-bold mt-0.5 print:text-black">
                        {result.totalMarks}
                      </p>
                    </div>
                    <div className="border rounded-lg p-3 print:p-3 text-center bg-subtle-gradient print:bg-gray-50 print:border-black/50">
                      <p className="text-xs print:text-xs text-muted-foreground print:text-black/75">
                        প্রাপ্ত GPA
                      </p>
                      <p className="text-lg print:text-xl font-bold text-brand-gradient print:bg-none print:text-black mt-0.5">
                        {result.gpa}
                      </p>
                    </div>
                    <div className="border rounded-lg p-3 print:p-3 text-center bg-subtle-gradient print:bg-gray-50 print:border-black/50">
                      <p className="text-xs print:text-xs text-muted-foreground print:text-black/75">
                        মেধাক্রম (Merit)
                      </p>
                      <p className="text-lg print:text-xl font-bold mt-0.5 flex items-center justify-center gap-1 print:text-black">
                        <Award className="size-4 text-warning print:hidden" />
                        {result.meritPosition}
                      </p>
                    </div>
                    <div className="border rounded-lg p-3 print:p-3 text-center bg-subtle-gradient print:bg-gray-50 print:border-black/50">
                      <p className="text-xs print:text-xs text-muted-foreground print:text-black/75">
                        ফলাফল (Status)
                      </p>
                      <p className="mt-1">
                        {result.status === 'PASSED' ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs print:text-xs font-bold bg-success/15 text-success print:bg-transparent print:border print:border-black print:text-black">
                            <CheckCircle2 className="size-3.5" />
                            PASSED
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs print:text-xs font-bold bg-destructive/15 text-destructive print:bg-transparent print:border print:border-black print:text-black">
                            <XCircle className="size-3.5" />
                            FAILED
                          </span>
                        )}
                      </p>
                    </div>
                  </div>

                  {/* বিষয়ভিত্তিক নম্বরপত্র টেবিল */}
                  <div className="overflow-x-auto rounded-lg border print:border-black/60">
                    <table className="w-full text-sm print:text-sm text-left">
                      <thead className="bg-muted/70 text-foreground border-b text-xs print:text-xs uppercase print:bg-gray-100 print:border-black/60">
                        <tr>
                          <th className="py-3 px-4 print:py-2.5 print:px-3">
                            কোড
                          </th>
                          <th className="py-3 px-4 print:py-2.5 print:px-3">
                            বিষয়ের নাম
                          </th>
                          <th className="py-3 px-3 print:py-2.5 print:px-2.5 text-center">
                            লিখিত
                          </th>
                          <th className="py-3 px-3 print:py-2.5 print:px-2.5 text-center">
                            নৈর্ব্যক্তিক
                          </th>
                          <th className="py-3 px-3 print:py-2.5 print:px-2.5 text-center">
                            ব্যবহারিক
                          </th>
                          <th className="py-3 px-3 print:py-2.5 print:px-2.5 text-center">
                            মোট
                          </th>
                          <th className="py-3 px-3 print:py-2.5 print:px-2.5 text-center">
                            গ্রেড
                          </th>
                          <th className="py-3 px-4 print:py-2.5 print:px-3 text-center">
                            পয়েন্ট
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y print:divide-black/25">
                        {result.subjects.map((sub) => (
                          <tr
                            key={sub.code}
                            className={
                              sub.grade === 'F'
                                ? 'bg-destructive/5 text-destructive font-medium'
                                : 'hover:bg-muted/30'
                            }
                          >
                            <td className="py-2.5 px-4 print:py-2.5 print:px-3 font-mono text-xs print:text-sm">
                              {sub.code}
                            </td>
                            <td className="py-2.5 px-4 print:py-2.5 print:px-3 font-medium">
                              {sub.name}
                            </td>
                            <td className="py-2.5 px-3 print:py-2.5 print:px-2.5 text-center">
                              {sub.written}
                            </td>
                            <td className="py-2.5 px-3 print:py-2.5 print:px-2.5 text-center">
                              {sub.mcq > 0 ? sub.mcq : '-'}
                            </td>
                            <td className="py-2.5 px-3 print:py-2.5 print:px-2.5 text-center">
                              {sub.practical !== undefined
                                ? sub.practical
                                : '-'}
                            </td>
                            <td className="py-2.5 px-3 print:py-2.5 print:px-2.5 text-center font-semibold">
                              {sub.total}
                            </td>
                            <td className="py-2.5 px-3 print:py-2.5 print:px-2.5 text-center font-bold">
                              {sub.grade}
                            </td>
                            <td className="py-2.5 px-4 print:py-2.5 print:px-3 text-center">
                              {sub.point}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* ✅ ভেরিফিকেশন ফুটার ও স্বাক্ষর ঘর (পেইজের একদম নিচে থাকবে) */}
              <div className="print-avoid-break px-6 pb-6 pt-10 print:px-6 print:pb-6 print:pt-12 border-t flex flex-col sm:flex-row print:flex-row justify-between items-start sm:items-end print:items-end gap-8 text-xs print:text-sm text-muted-foreground print:text-black/80 print:border-black/40">
                <div className="space-y-1">
                  <p className="inline-flex items-center gap-1.5 text-foreground print:text-black font-medium">
                    <ShieldCheck className="size-4 text-success print:text-black" />
                    Digitally Verified Transcript
                  </p>
                  <p>
                    Verification ID: MHS-{result.session}-{result.roll}
                  </p>
                </div>

                <div className="flex gap-14 pt-6 sm:pt-0 print:pt-0 self-end">
                  <div className="text-center">
                    <div className="w-36 border-t border-foreground/40 print:border-black mb-1.5" />
                    <p className="font-medium text-foreground print:text-black">
                      শ্রেণি শিক্ষক
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-36 border-t border-foreground/40 print:border-black mb-1.5" />
                    <p className="font-medium text-foreground print:text-black">
                      প্রধান শিক্ষক
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
