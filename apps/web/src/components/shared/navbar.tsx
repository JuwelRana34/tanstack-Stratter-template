import BetterAuthHeader from '#/integrations/better-auth/header-user'
import { Link, useLocation, useRouteContext } from '@tanstack/react-router'
import {
  ClipboardCheck,
  FileText,
  Home,
  Menu,
  School,
  Sparkles,
  User,
  type LucideIcon,
} from 'lucide-react'
import React, { useCallback, useEffect, useRef, useState } from 'react'

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '#/components/ui/sheet'
import { Button, buttonVariants } from '../ui/button'

interface NavItem {
  label: string
  to: '/' | '/notice' | '/result' | '/about' | '/profile' | '/admin'
  icon: LucideIcon
  badge?: string
  requiresAuth?: boolean
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/', icon: Home },
  { label: 'Results', to: '/result', icon: ClipboardCheck },
  { label: 'Notice', to: '/notice', icon: FileText },
  { label: 'About', to: '/about', icon: School },
  { label: 'Profile', to: '/profile', icon: User, requiresAuth: true },
  { label: 'Admin', to: '/admin', icon: Sparkles, requiresAuth: true },
]

const MOBILE_NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/', icon: Home },
  { label: 'Results', to: '/result', icon: ClipboardCheck },
  { label: 'Notice', to: '/notice', icon: FileText },
  { label: 'About', to: '/about', icon: School },
]

export function NavbarLayout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation()
    const { session } = useRouteContext({ from: '__root__' })

    const visibleNavItems = NAV_ITEMS.filter(
      (item) => !item.requiresAuth || Boolean(session?.user),
    )

  // নেস্টেড রাউট (যেমন: /projects/123) সাপোর্ট করার জন্য অ্যাক্টিভ ইনডেক্স নির্ণয়
  const activeIndex = Math.max(
    0,
    NAV_ITEMS.findIndex((item) =>
      item.to === '/' ? pathname === '/' : pathname.startsWith(item.to),
    ),
  )

  const desktopTabRefs = useRef<(HTMLAnchorElement | null)[]>([])
  const [desktopPill, setDesktopPill] = useState({
    left: 0,
    width: 0,
    ready: false,
  })

  const mobileTabRefs = useRef<(HTMLAnchorElement | null)[]>([])
  const [mobilePill, setMobilePill] = useState({
    left: 0,
    width: 0,
    ready: false,
  })

  const updatePills = useCallback(() => {
    const currentDesktopTab = desktopTabRefs.current[activeIndex]
    if (currentDesktopTab && currentDesktopTab.offsetWidth > 0) {
      setDesktopPill({
        left: currentDesktopTab.offsetLeft,
        width: currentDesktopTab.offsetWidth,
        ready: true,
      })
    }

    const currentMobileTab = mobileTabRefs.current[activeIndex]
    if (currentMobileTab && currentMobileTab.offsetWidth > 0) {
      setMobilePill({
        left: currentMobileTab.offsetLeft,
        width: currentMobileTab.offsetWidth,
        ready: true,
      })
    }
  }, [activeIndex])

  useEffect(() => {
    updatePills()

    // ফন্ট লোড বা স্ক্রিন রিসাইজে পিলের মাপ নিখুঁত রাখতে ResizeObserver ব্যবহার
    const observer = new ResizeObserver(updatePills)
    const activeDesktop = desktopTabRefs.current[activeIndex]
    const activeMobile = mobileTabRefs.current[activeIndex]

    if (activeDesktop) observer.observe(activeDesktop)
    if (activeMobile) observer.observe(activeMobile)
    window.addEventListener('resize', updatePills)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', updatePills)
    }
  }, [activeIndex, updatePills])

  return (
    <div className="min-h-screen  flex flex-col font-sans ">
      {/* ===================================================================== */}
      {/* ১. টপ হেডার বার (ডেস্কটপে লোগো + স্লাইডিং পিল, মোবাইলে শুধু লোগো ও নাম)      */}
      {/* ===================================================================== */}
      <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-xl border-b border-blue-800/10">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2">
          {/* ব্র্যান্ড লোগো ও নাম */}
          <Link
            to="/"
            className="flex items-center gap-2 min-w-0 group focus:outline-none"
          >
            <div className="w-16 h-16 md:w-20 md:h-20 shrink-0 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
              <img
                src="/Logo.png"
                alt="Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-bold text-sm sm:text-base tracking-tight text-slate-700 leading-none truncate">
                MSH <span className="text-blue-500">School</span>
              </span>
              <span className="text-[10px] text-slate-600 font-medium mt-0.5 truncate">
                Dupchancia, Bogura
              </span>
            </div>
          </Link>
          {/* ডেস্কটপ স্লাইডিং পিল ন্যাভবার */}
          <nav
            aria-label="Desktop Navigation"
            className="hidden md:flex relative items-center  p-1.5 "
          >
            {/* স্লাইডিং ব্যাকগ্রাউন্ড পিল */}
            <div
              className={`absolute top-1.5 bottom-1.5 bg-blue-100 rounded-full shadow-md shadow-blue-600/30 transition-all duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] pointer-events-none z-0 ${
                desktopPill.ready ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                transform: `translateX(${desktopPill.left}px)`,
                width: `${desktopPill.width}px`,
              }}
            />

            {visibleNavItems.map((item, index) => {
              const Icon = item.icon
              const isActive = activeIndex === index

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  ref={(el) => {
                    desktopTabRefs.current[index] = el
                  }}
                  className={`relative z-10 px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-200 flex items-center gap-2 select-none ${
                    isActive
                      ? 'text-blue-600'
                      : 'text-slate-600 hover:text-pink-700'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span
                      className={`px-1.5 py-0.5 text-[10px] rounded-full font-bold transition-colors ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-green-500 text-slate-100'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              )
            })}
          </nav>
          {/* ডানপাশের অ্যাকশন বাটন (প্রয়োজনে প্রোফাইল ড্রপডাউন বা থিম টগল রাখতে পারেন) */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Menu className="size-6" />
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Mobile Menu</SheetTitle>
                  <SheetDescription>
                    mobile menu use more helpfull you to mange this site.
                  </SheetDescription>
                </SheetHeader>
                {session?.user && (
                  <>
                    <p className="text-sm text-slate-600 px-4">
                      Welcome, {session?.user?.name}!
                    </p>
                    <div className="grid flex-1 auto-rows-min gap-6 px-2">
                      <SheetClose asChild
                        className={buttonVariants({ variant: 'secondary' })}
                      >
                        <Link to="/admin" className="w-full">
                          Admin Dashboard
                        </Link>
                      </SheetClose>

                      {/* FIXME:someting add here ? */}
                    </div>
                  </>
                )}

                <SheetFooter>
                  <BetterAuthHeader />
                  <SheetClose asChild>
                    <Button
                      className="bg-rose-600 hover:bg-rose-700 text-white w-full"
                      variant="outline"
                    >
                      Close
                    </Button>
                  </SheetClose>
                </SheetFooter>
              </SheetContent>
            </Sheet>
          </div>

          <div className="hidden md:flex shrink-0  items-center">
            <BetterAuthHeader />
          </div>
        </div>
      </header>

      {/* ===================================================================== */}
      {/* ২. মেইন পেজ কন্টেন্ট এরিয়া                                              */}
      {/* ===================================================================== */}
      <main className="flex-1 pb-10 ">{children}</main>

      {/* ===================================================================== */}
      {/* ৩. মোবাইল বটম নেভিগেশন বার                                              */}
      {/* ===================================================================== */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="fixed md:hidden bottom-0 left-0 right-0 z-50 mx-auto max-w-md bg-white/15 backdrop-blur-xl p-1.5   shadow-[0_10px_35px_rgba(0,0,0,0.65)] grid grid-cols-4 items-center"
      >
        {/* মোবাইল বটম স্লাইডিং পিল */}
        <div
          className={`absolute top-1.5 bottom-1.5 bg-blue-100 rounded-lg shadow-md shadow-blue-600/30 transition-all duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] pointer-events-none z-0 ${
            mobilePill.ready ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            transform: `translateX(${mobilePill.left}px)`,
            width: `${mobilePill.width}px`,
          }}
        />

        {MOBILE_NAV_ITEMS.map((item, index) => {
          const Icon = item.icon
          const isActive = activeIndex === index

          return (
            <Link
              key={item.to}
              to={item.to}
              ref={(el) => {
                mobileTabRefs.current[index] = el
              }}
              className={`relative z-10 py-2 flex flex-col items-center justify-center gap-0.5 rounded transition-colors duration-200 select-none ${
                isActive
                  ? 'text-blue-600'
                  : 'text-slate-500 hover:text-pink-700'
              }`}
            >
              <div className="relative">
                <Icon className="w-5 h-5" />
                {item.badge && (
                  <span className="absolute -top-3 -right-3 w-5 h-5 rounded-full bg-green-500 text-white text-[9px] font-bold flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-[11px] font-semibold tracking-tight">
                {item.label}
              </span>
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
