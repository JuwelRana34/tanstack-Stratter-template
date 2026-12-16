import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import {
  Bell,
  Calendar,
  Download,
  Eye,
  FileText,
  Hash,
  Pin,
  Printer,
  Search,
  X,
} from 'lucide-react'
import { Button } from '#/components/ui/button.tsx'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '#/components/ui/card.tsx'
import { Input } from '#/components/ui/input.tsx'

export const Route = createFileRoute('/_public/notice/')({
  component: NoticesPage,
})

type NoticeCategory = 'All' | 'Academic' | 'Exam' | 'Admission' | 'Holiday'

interface NoticeItem {
  id: string
  memoNo: string
  title: string
  category: Exclude<NoticeCategory, 'All'>
  date: string
  summary: string
  body: string
  isPinned?: boolean
  isNew?: boolean
}

const MOCK_NOTICES: NoticeItem[] = [
  {
    id: '1',
    memoNo: 'মউবি/পরীক্ষা/২০২৬/১৪২',
    title:
      'বার্ষিক পরীক্ষা ২০২৬-এর সময়সূচি (রুটিন) ও প্রবেশপত্র সংগ্রহ সংক্রান্ত জরুরি বিজ্ঞপ্তি',
    category: 'Exam',
    date: '১০ ডিসেম্বর, ২০২৬',
    summary:
      'আগামী ২০ ডিসেম্বর ২০২৬ থেকে ৬ষ্ঠ থেকে ৯ম শ্রেণির বার্ষিক পরীক্ষা শুরু হবে। সকল শিক্ষার্থীকে আগামী ১৭ ডিসেম্বরের মধ্যে প্রবেশপত্র সংগ্রহের নির্দেশ দেওয়া হলো।',
    body: `এতদ্বারা মর্তুজাপুর উচ্চ বিদ্যালয়ের ৬ষ্ঠ থেকে ৯ম শ্রেণির সকল শিক্ষার্থী ও অভিভাবকদের অবগতির জন্য জানানো যাচ্ছে যে, ২০২৬ শিক্ষাবর্ষের বার্ষিক পরীক্ষা আগামী ২০ ডিসেম্বর, ২০২৬ (রবিবার) সকাল ১০:০০ ঘটিকা হতে অনুষ্ঠিত হবে।\n\nনির্দেশাবলি:\n১. প্রত্যেক শিক্ষার্থীকে পরীক্ষা শুরুর অন্তত ৩০ মিনিট পূর্বে নির্ধারিত আসনে উপস্থিত থাকতে হবে।\n২. বিদ্যালয়ের বকেয়া বেতন ও পরীক্ষার ফি পরিশোধ সাপেক্ষে আগামী ১৫ ও ১৭ ডিসেম্বর অফিস কক্ষ থেকে প্রবেশপত্র (Admit Card) সংগ্রহ করতে হবে।\n৩. পরীক্ষার হলে কোনো প্রকার ইলেকট্রনিক ডিভাইস বা মোবাইল ফোন আনা সম্পূর্ণ নিষিদ্ধ।`,
    isPinned: true,
    isNew: true,
  },
  {
    id: '2',
    memoNo: 'মউবি/ভর্তি/২০২৬/১৩৯',
    title:
      '২০২৭ শিক্ষাবর্ষে ৬ষ্ঠ থেকে ৯ম শ্রেণিতে নতুন ছাত্র-ছাত্রী ভর্তি বিজ্ঞপ্তি',
    category: 'Admission',
    date: '০৫ ডিসেম্বর, ২০২৬',
    summary:
      'আগামী শিক্ষাবর্ষে শূন্য আসনে ভর্তির আবেদন ফরম বিদ্যালয়ের অফিস কক্ষ ও অনলাইন পোর্টাল থেকে সংগ্রহ ও জমা দেওয়া যাবে।',
    body: `২০২৭ শিক্ষাবর্ষে মর্তুজাপুর উচ্চ বিদ্যালয়ে ৬ষ্ঠ, ৭ম, ৮ম ও ৯ম শ্রেণিতে সীমিত সংখ্যক শূন্য আসনে ছাত্র-ছাত্রী ভর্তি করা হবে।\n\nপ্রয়োজনীয় কাগজপত্র:\n• শিক্ষার্থীর অনলাইন জন্ম নিবন্ধন সনদের ফটোকপি।\n• পূর্ববর্তী বিদ্যালয়ের ছাড়পত্র (TC) ও সর্বশেষ পরীক্ষার নম্বরপত্র।\n• পিতা ও মাতার জাতীয় পরিচয়পত্রের (NID) ফটোকপি এবং ২ কপি পাসপোর্ট সাইজের রঙিন ছবি।`,
    isNew: true,
  },
  {
    id: '3',
    memoNo: 'মউবি/প্রশা/২০২৬/১৩৫',
    title: 'মহান বিজয় দিবস উদযাপন উপলক্ষ্যে কর্মসূচি ও বিদ্যালয় বন্ধের নোটিশ',
    category: 'Holiday',
    date: '০১ ডিসেম্বর, ২০২৬',
    summary:
      'আগামী ১৬ ডিসেম্বর মহান বিজয় দিবস যথাযোগ্য মর্যাদায় উদযাপন উপলক্ষ্যে সকাল ৮:৩০ ঘটিকায় সকল শিক্ষক ও শিক্ষার্থীদের উপস্থিত থাকার অনুরোধ করা হলো।',
    body: `আগামী ১৬ ডিসেম্বর মহান বিজয় দিবস উপলক্ষ্যে বিদ্যালয় প্রাঙ্গণে জাতীয় পতাকা উত্তোলন, র‍্যালি, চিত্রাঙ্কন প্রতিযোগিতা ও আলোচনা সভার আয়োজন করা হয়েছে। উক্ত অনুষ্ঠানে সকল শিক্ষক-কর্মচারী ও শিক্ষার্থীদের নির্ধারিত ইউনিফর্ম পরিধান করে উপস্থিত থাকার জন্য নির্দেশ দেওয়া হলো।`,
  },
  {
    id: '4',
    memoNo: 'মউবি/একা/২০২৬/১২৮',
    title: 'অভিভাবক সমাবেশ ও শিক্ষার্থীদের উপস্থিতি সংক্রান্ত বিজ্ঞপ্তি',
    category: 'Academic',
    date: '২২ নভেম্বর, ২০২৬',
    summary:
      'শিক্ষার্থীদের পড়াশোনার মানোন্নয়ন ও নিয়মিত উপস্থিতি নিশ্চিতকরণের লক্ষ্যে আগামী শনিবার সকাল ১১:০০ ঘটিকায় অভিভাবক সমাবেশ অনুষ্ঠিত হবে।',
    body: `শিক্ষার্থীদের বার্ষিক পরীক্ষার প্রস্তুতি ও শ্রেণিকক্ষে নিয়মিত উপস্থিতি পর্যালোচনার জন্য আগামী শনিবার সকাল ১১:০০ ঘটিকায় বিদ্যালয় মিলনায়তনে এক অভিভাবক সমাবেশ অনুষ্ঠিত হবে। সম্মানিত অভিভাবকবৃন্দকে যথাসময়ে উপস্থিত থাকার জন্য বিশেষভাবে অনুরোধ করা যাচ্ছে।`,
  },
]

const CATEGORIES: NoticeCategory[] = [
  'All',
  'Exam',
  'Admission',
  'Academic',
  'Holiday',
]

function NoticesPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<NoticeCategory>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeNotice, setActiveNotice] = useState<NoticeItem | null>(null)

  const filteredNotices = MOCK_NOTICES.filter((notice) => {
    const matchesCategory =
      selectedCategory === 'All' || notice.category === selectedCategory
    const q = searchQuery.toLowerCase().trim()
    const matchesSearch =
      !q ||
      notice.title.toLowerCase().includes(q) ||
      notice.summary.toLowerCase().includes(q) ||
      notice.memoNo.toLowerCase().includes(q)
    return matchesCategory && matchesSearch
  })

  return (
    <div className="bg-surface-gradient min-h-[calc(100vh-4rem)]">
      <div className="container-wrapper section-padding space-y-8">
        {/* অফিসিয়াল গ্র্যাডিয়েন্ট পেজ হেডার */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-subtle-gradient border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wide">
            <Bell className="size-4" />
            <span>Official Notice Board</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight">
            নোটিশ বোর্ড ও{' '}
            <span className="text-brand-gradient">অফিসিয়াল বিজ্ঞপ্তি</span>
          </h1>
          <p className="text-muted-foreground text-sm">
            মর্তুজাপুর উচ্চ বিদ্যালয়ের সকল একাডেমিক ঘোষণা, পরীক্ষার রুটিন, ভর্তি
            ও প্রশাসনিক বিজ্ঞপ্তি
          </p>
        </div>

        {/* সার্চ ও ক্যাটাগরি ফিল্টার বার */}
        <Card className="max-w-4xl mx-auto border-primary/15">
          <CardContent className="p-4 flex flex-col md:flex-row gap-4 justify-between items-center">
            <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
              {CATEGORIES.map((category) => (
                <Button
                  key={category}
                  size="sm"
                  variant={selectedCategory === category ? 'default' : 'ghost'}
                  onClick={() => setSelectedCategory(category)}
                  className={
                    selectedCategory === category
                      ? 'bg-brand-gradient border-0 h-8 text-xs'
                      : 'h-8 text-xs'
                  }
                >
                  {category}
                </Button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="শিরোনাম বা স্মারক নং খুঁজুন..."
                className="pl-9 h-9 text-sm"
              />
            </div>
          </CardContent>
        </Card>

        {/* নোটিশ লিস্ট */}
        <div className="max-w-4xl mx-auto space-y-4">
          {filteredNotices.length === 0 ? (
            <Card>
              <CardContent className="py-14 text-center space-y-2">
                <FileText className="size-8 mx-auto text-muted-foreground/60" />
                <p className="font-medium">কোনো বিজ্ঞপ্তি পাওয়া যায়নি</p>
                <p className="text-xs text-muted-foreground">
                  অন্য কোনো ক্যাটাগরি নির্বাচন করুন বা সার্চ শব্দ পরিবর্তন করে
                  দেখুন।
                </p>
              </CardContent>
            </Card>
          ) : (
            filteredNotices.map((notice) => (
              <Card
                key={notice.id}
                className={`overflow-hidden transition-all hover:shadow-md ${
                  notice.isPinned
                    ? 'border-primary/40 bg-subtle-gradient'
                    : 'hover:border-primary/30'
                }`}
              >
                {notice.isPinned && (
                  <div className="h-1 w-full bg-brand-gradient" />
                )}

                <CardHeader className="pb-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground mb-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      {notice.isPinned && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-brand-gradient font-semibold">
                          <Pin className="size-3" />
                          PINNED
                        </span>
                      )}
                      <span className="px-2.5 py-0.5 rounded-full bg-secondary text-secondary-foreground font-medium">
                        {notice.category}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                        <Hash className="size-3" />
                        {notice.memoNo}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="size-3.5" />
                        {notice.date}
                      </span>
                      {notice.isNew && (
                        <span className="px-2 py-0.5 rounded-full bg-success/15 text-success font-bold text-[10px]">
                          NEW
                        </span>
                      )}
                    </div>
                  </div>

                  <CardTitle
                    onClick={() => setActiveNotice(notice)}
                    className="text-base sm:text-lg leading-snug hover:text-primary cursor-pointer transition-colors"
                  >
                    {notice.title}
                  </CardTitle>
                  <CardDescription className="pt-1.5 text-foreground/80 leading-relaxed">
                    {notice.summary}
                  </CardDescription>
                </CardHeader>

                <CardContent className="pt-2 border-t flex items-center justify-between gap-2 bg-muted/15">
                  <span className="text-xs text-muted-foreground">
                    প্রকাশক: প্রধান শিক্ষকের কার্যালয়
                  </span>
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setActiveNotice(notice)}
                      className="gap-1.5 h-8 text-xs"
                    >
                      <Eye className="size-3.5" />
                      বিস্তারিত পড়ুন
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setActiveNotice(notice)}
                      className="gap-1.5 h-8 text-xs"
                    >
                      <Download className="size-3.5" />
                      বিজ্ঞপ্তি কপি
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {/* অফিসিয়াল নোটিশ রিডার মডাল */}
        {activeNotice && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-background border border-primary/20 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl">
              <div className="h-1.5 w-full bg-brand-gradient print:hidden" />

              <div className="no-print sticky top-0 bg-background/95 backdrop-blur border-b px-6 py-3.5 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Official Circular Preview
                </span>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => window.print()}
                    className="gap-1.5 h-8"
                  >
                    <Printer className="size-3.5" />
                    Print
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setActiveNotice(null)}
                    className="size-8"
                  >
                    <X className="size-4" />
                  </Button>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div className="text-center border-b pb-4 space-y-1">
                  <h3 className="text-xl font-bold">
                    মর্তুজাপুর উচ্চ বিদ্যালয়
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    মর্তুজাপুর, আক্কেলপুর, জয়পুরহাট • EIIN: 121845
                  </p>
                </div>

                <div className="flex flex-wrap justify-between gap-2 text-xs font-medium text-muted-foreground">
                  <span>স্মারক নং: {activeNotice.memoNo}</span>
                  <span>তারিখ: {activeNotice.date}</span>
                </div>

                <div className="space-y-4">
                  <h4 className="text-lg font-bold leading-snug underline underline-offset-4">
                    বিষয়: {activeNotice.title}
                  </h4>
                  <p className="text-sm leading-7 whitespace-pre-line text-foreground/90">
                    {activeNotice.body}
                  </p>
                </div>

                <div className="pt-10 flex justify-end">
                  <div className="text-center text-xs">
                    <div className="w-36 border-t border-foreground/50 mb-1.5" />
                    <p className="font-bold">প্রধান শিক্ষক</p>
                    <p className="text-muted-foreground">
                      মর্তুজাপুর উচ্চ বিদ্যালয়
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
