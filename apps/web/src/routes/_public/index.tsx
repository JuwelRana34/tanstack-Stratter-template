import { createFileRoute, Link } from '@tanstack/react-router'
import {
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  GraduationCap,
  MapPin,
  Phone,
  Pin,
  School,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react'
import { Button } from '#/components/ui/button.tsx'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '#/components/ui/card.tsx'

export const Route = createFileRoute('/_public/')({
  component: HomePage,
})

// ডেমো পরিসংখ্যান (পরবর্তীতে API/DB থেকে ডাইনামিক করা যাবে)
const SCHOOL_STATS = [
  { label: 'অধ্যয়নরত শিক্ষার্থী', value: '১,২৫০+', icon: Users },
  { label: 'অভিজ্ঞ শিক্ষকমণ্ডলী', value: '৩২ জন', icon: GraduationCap },
  { label: 'এসএসসি পাসের হার', value: '৯৮.৫%', icon: Award },
  { label: 'গৌরবময় পথচলা', value: '৫৮+ বছর', icon: School },
]

// হোম পেজে দেখানোর জন্য সাম্প্রতিক ৩টি নোটিশ
const LATEST_NOTICES = [
  {
    id: '1',
    title:
      'বার্ষিক পরীক্ষা ২০২৬-এর সময়সূচি (রুটিন) ও প্রবেশপত্র সংগ্রহ সংক্রান্ত জরুরি বিজ্ঞপ্তি',
    date: '১০ ডিসেম্বর, ২০২৬',
    category: 'Exam',
    isPinned: true,
  },
  {
    id: '2',
    title:
      '২০২৭ শিক্ষাবর্ষে ৬ষ্ঠ থেকে ৯ম শ্রেণিতে নতুন ছাত্র-ছাত্রী ভর্তি বিজ্ঞপ্তি',
    date: '০৫ ডিসেম্বর, ২০২৬',
    category: 'Admission',
    isNew: true,
  },
  {
    id: '3',
    title: 'মহান বিজয় দিবস উদযাপন উপলক্ষ্যে কর্মসূচি ও বিদ্যালয় বন্ধের নোটিশ',
    date: '০১ ডিসেম্বর, ২০২৬',
    category: 'Holiday',
  },
]

// একাডেমিক বিভাগসমূহ
const ACADEMIC_GROUPS = [
  {
    title: 'বিজ্ঞান বিভাগ (Science)',
    description:
      'আধুনিক পদার্থ, রসায়ন, জীববিজ্ঞান ও আইসিটি ল্যাব সুবিধাসহ হাতে-কলমে বিজ্ঞান শিক্ষার সুব্যবস্থা।',
    badge: 'Lab Facilities',
  },
  {
    title: 'মানবিক বিভাগ (Humanities)',
    description:
      'ইতিহাস, ভূগোল, পৌরনীতি ও অর্থনীতি বিষয়ে গভীর জ্ঞান অর্জন এবং সৃজনশীল নেতৃত্ব বিকাশের পরিবেশ।',
    badge: 'Creative Learning',
  },
  {
    title: 'ব্যবসায় শিক্ষা (Business Studies)',
    description:
      'হিসাববিজ্ঞান, ফিন্যান্স ও ব্যবসায় উদ্যোগ বিষয়ে বাস্তবমুখী ও আধুনিক বাণিজ্যিক শিক্ষার ভিত্তি।',
    badge: 'Modern Curriculum',
  },
]

function HomePage() {
  return (
    <div className="bg-surface-gradient">
      {/* ১. হিরো সেকশন (Hero Section) */}
      <section className="relative overflow-hidden border-b">
        <div className="bg-subtle-gradient">
          <div className="container-wrapper py-5 ">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* বাম পাশের কন্টেন্ট */}
              <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-background/90 border border-primary/20 text-primary text-xs font-semibold shadow-2xs">
                  <Sparkles className="size-3.5" />
                  <span>EIIN: 121845 • স্থাপিত: ১৯৬৮ ইং</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                  আলোকিত মানুষ গড়ার ঐতিহ্যবাহী বিদ্যাপীঠ
                  <span className="text-brand-gradient block sm:inline">
                    মর্তুজাপুর উচ্চ বিদ্যালয়
                  </span>
                </h1>

                <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                  নৈতিক শিক্ষা, আধুনিক প্রযুক্তি এবং সহশিক্ষা কার্যক্রমের
                  সমন্বয়ে শিক্ষার্থীদের আগামীর যোগ্য নাগরিক হিসেবে গড়ে তোলাই
                  আমাদের মূল লক্ষ্য।
                </p>

                {/* প্রাইমারি অ্যাকশন বাটনসমূহ */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2 ">
                  <Button
                    asChild
                    size="lg"
                    className=" border-0 gap-2 shadow-sm hover:opacity-95"
                  >
                    <Link to="/result">
                      <GraduationCap className="size-4" />
                      অনলাইন রেজাল্ট দেখুন
                    </Link>
                  </Button>

                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="gap-2 bg-background/80"
                  >
                    <Link to="/notice">
                      <Bell className="size-4 text-primary" />
                      নোটিশ বোর্ড
                    </Link>
                  </Button>
                </div>

                {/* কুইক ট্রাস্ট ব্যাজ */}
                <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="size-4 text-success" />
                    ডিজিটাল মার্কশিট ও রেজাল্ট পোর্টাল
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="size-4 text-success" />
                    মাধ্যমিক ও উচ্চমাধ্যমিক শিক্ষা বোর্ড অনুমোদিত
                  </span>
                </div>
              </div>

              {/* ডান পাশের স্কুল পরিচিতি ও হাইলাইট কার্ড */}
              <div className="lg:col-span-5">
                <Card className="overflow-hidden border-primary/20 shadow-lg bg-background/95 backdrop-blur">
                  <div className="h-2 w-full bg-brand-gradient" />
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                        Campus Overview
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-success/15 text-success text-xs font-bold">
                        Admission Open 2027
                      </span>
                    </div>
                    <CardTitle className="text-xl pt-1">
                      মর্তুজাপুর উচ্চ বিদ্যালয়, আক্কেলপুর
                    </CardTitle>
                    <CardDescription className="flex items-center gap-1.5 text-xs">
                      <MapPin className="size-3.5 text-primary shrink-0" />
                      মর্তুজাপুর, আক্কেলপুর, জয়পুরহাট, রাজশাহী বিভাগ
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* মিনি স্ট্যাট গ্রিড */}
                    <div className="grid grid-cols-2 gap-3">
                      {SCHOOL_STATS.map((stat) => {
                        const Icon = stat.icon
                        return (
                          <div
                            key={stat.label}
                            className="p-3 rounded-lg border bg-subtle-gradient space-y-1"
                          >
                            <div className="flex items-center justify-between text-primary">
                              <Icon className="size-4" />
                            </div>
                            <p className="text-lg sm:text-xl font-bold tracking-tight">
                              {stat.value}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {stat.label}
                            </p>
                          </div>
                        )
                      })}
                    </div>

                    <div className="pt-2 border-t flex items-center justify-between text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <Phone className="size-3.5 text-primary" />
                        অফিস: +880 1700-000000
                      </span>
                      <Link
                        to="/about"
                        className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                      >
                        বিস্তারিত জানুন
                        <ArrowRight className="size-3.5" />
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ২. সাম্প্রতিক নোটিশ বোর্ড ও কুইক লিংক সেকশন */}
      <section className="container-wrapper section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* বাম পাশে: সাম্প্রতিক নোটিশসমূহ (৭ কলাম) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h2 className="text-xl sm:text-2xl font-bold flex items-center gap-2">
                  <Bell className="size-5 text-primary" />
                  সাম্প্রতিক বিজ্ঞপ্তি ও নোটিশ
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  বিদ্যালয়ের সর্বশেষ একাডেমিক ও প্রশাসনিক ঘোষণা
                </p>
              </div>

              <Button asChild variant="outline" size="sm" className="gap-1.5">
                <Link to="/notice">
                  সব নোটিশ
                  <ArrowRight className="size-3.5" />
                </Link>
              </Button>
            </div>

            <div className="space-y-3">
              {LATEST_NOTICES.map((notice) => (
                <Card
                  key={notice.id}
                  className={`transition-all hover:border-primary/40 hover:shadow-xs ${
                    notice.isPinned
                      ? 'border-primary/35 bg-subtle-gradient'
                      : ''
                  }`}
                >
                  <CardContent className="p-4 flex items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        {notice.isPinned && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-brand-gradient font-semibold text-[11px]">
                            <Pin className="size-3" />
                            PINNED
                          </span>
                        )}
                        <span className="px-2 py-0.5 rounded bg-secondary text-secondary-foreground font-medium">
                          {notice.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-muted-foreground">
                          <Calendar className="size-3" />
                          {notice.date}
                        </span>
                        {notice.isNew && (
                          <span className="px-1.5 py-0.5 rounded bg-success/15 text-success font-bold text-[10px]">
                            NEW
                          </span>
                        )}
                      </div>

                      <Link
                        to="/notice"
                        className="block font-semibold text-sm sm:text-base leading-snug hover:text-primary transition-colors"
                      >
                        {notice.title}
                      </Link>
                    </div>

                    <Button
                      asChild
                      variant="ghost"
                      size="icon"
                      className="shrink-0 size-8 text-muted-foreground hover:text-primary"
                    >
                      <Link to="/notice" aria-label="View notice">
                        <ArrowRight className="size-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* ডান পাশে: প্রধান শিক্ষকের বাণী ও কুইক সার্ভিস (৫ কলাম) */}
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold flex items-center gap-2">
              <Building2 className="size-5 text-primary" />
              প্রধান শিক্ষকের বাণী
            </h2>

            <Card className="border-primary/15 overflow-hidden">
              <CardHeader className="bg-subtle-gradient border-b pb-4">
                <div className="flex items-center gap-3.5">
                  <div className="size-12 rounded-full bg-brand-gradient flex-center font-bold text-lg shrink-0">
                    প্র.শি
                  </div>
                  <div>
                    <CardTitle className="text-base">প্রধান শিক্ষক</CardTitle>
                    <CardDescription className="text-xs">
                      মর্তুজাপুর উচ্চ বিদ্যালয়, আক্কেলপুর
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-4 space-y-3 text-sm text-foreground/85 leading-relaxed">
                <p>
                  “শিক্ষা কেবল পাঠ্যপুস্তকের পাতায় সীমাবদ্ধ নয়; এটি মানুষের
                  মননশীলতা, নৈতিকতা ও সৃজনশীলতার বিকাশ ঘটায়। মর্তুজাপুর উচ্চ
                  বিদ্যালয় প্রতিষ্ঠালগ্ন থেকেই এই অঞ্চলে মানসম্মত শিক্ষা
                  বিস্তারে অগ্রণী ভূমিকা পালন করে আসছে।”
                </p>
                <p className="text-xs text-muted-foreground">
                  — শিক্ষার্থী, অভিভাবক ও প্রাক্তন শিক্ষার্থীদের সম্মিলিত
                  প্রচেষ্টায় আমাদের এই পথচলা আরও সমৃদ্ধ হোক।
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ৩. একাডেমিক বিভাগসমূহ (Academic Programs) */}
      <section className="border-t bg-background/60">
        <div className="container-wrapper section-padding space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-subtle-gradient border border-primary/20 text-primary text-xs font-semibold">
              <BookOpen className="size-3.5" />
              <span>Academic Streams</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold">
              আমাদের{' '}
              <span className="text-brand-gradient">একাডেমিক বিভাগসমূহ</span>
            </h2>
            <p className="text-sm text-muted-foreground">
              জাতীয় শিক্ষাক্রম অনুযায়ী ৬ষ্ঠ থেকে ১০ম শ্রেণি পর্যন্ত আধুনিক ও
              মানসম্মত পাঠদান
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ACADEMIC_GROUPS.map((group) => (
              <Card
                key={group.title}
                className="border-primary/15 hover:border-primary/40 transition-all hover:shadow-md flex flex-col justify-between"
              >
                <CardHeader>
                  <div className="mb-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-subtle-gradient border border-primary/20 text-primary text-xs font-semibold">
                      {group.badge}
                    </span>
                  </div>
                  <CardTitle className="text-lg">{group.title}</CardTitle>
                  <CardDescription className="pt-1.5 leading-relaxed text-foreground/80">
                    {group.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="pt-0">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                  >
                    পাঠ্যক্রম ও বিস্তারিত দেখুন
                    <ArrowRight className="size-3.5" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ৪. বটম কল-টু-অ্যাকশন ব্যানার (CTA Banner) */}
      <section className="container-wrapper pb-16">
        <div className="rounded-2xl bg-brand-gradient p-8 sm:p-10 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-xl sm:text-2xl font-bold">
              অনলাইনে পরীক্ষার ফলাফল ও মার্কশিট যাচাই করুন
            </h2>
            <p className="text-sm opacity-90">
              যেকোনো সময় শ্রেণি ও রোল নম্বর দিয়ে শিক্ষার্থীর ডিজিটাল একাডেমিক
              ট্রান্সক্রিপ্ট দেখুন ও প্রিন্ট করুন।
            </p>
          </div>

          <Button
            asChild
            size="lg"
            variant="secondary"
            className="shrink-0 font-semibold gap-2 shadow-xs"
          >
            <Link to="/result">
              রেজাল্ট পোর্টালে যান
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
