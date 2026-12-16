import { useApiQuery } from '#/hooks/use-api'
import type { User } from '@repo/db'
import type { ApiResponse } from '@repo/validator'
import { createFileRoute, Link } from '@tanstack/react-router'
import {
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Fingerprint,
  Mail,
  ShieldCheck,
  UserRound,
} from 'lucide-react'
import type { ReactNode } from 'react'

import { Button, buttonVariants } from '#/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '#/components/ui/card'
import { getEntityTimestamps } from '#/lib/date-utils'

export const Route = createFileRoute('/_public/profile/')({
  component: RouteComponent,
})

function RouteComponent() {
  const { data, isPending, error } = useApiQuery<ApiResponse<User[]>>(
    ['user'],
    '/users',
  )

  if (isPending) {
    return (
      <main className="container-wrapper py-10">
        <div className="space-y-6 animate-pulse">
          <div className="space-y-2">
            <div className="h-8 w-40 rounded-lg bg-muted" />
            <div className="h-4 w-64 rounded-lg bg-muted" />
          </div>
          <div className="h-52 rounded-2xl bg-muted" />
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="h-72 rounded-2xl bg-muted lg:col-span-2" />
            <div className="h-72 rounded-2xl bg-muted" />
          </div>
        </div>
      </main>
    )
  }

  if (error || !data?.data?.length) {
    return (
      <main className="container-wrapper py-12">
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center gap-3 py-16 text-center">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-muted">
              <UserRound className="size-7 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-semibold">
              {error ? 'Unable to load profile' : 'No user found'}
            </h2>
            <p className="max-w-sm text-sm text-muted-foreground">
              {error?.message ??
                'Your profile information is currently unavailable.'}
            </p>
            {error && (
              <Link
                to="/login"
                className={buttonVariants({ variant: 'outline' })}
              >
                Go to Login
              </Link>
            )}
          </CardContent>
        </Card>
      </main>
    )
  }

  const user = data.data[0]
  const { createdAt, updatedAt } = getEntityTimestamps(user)

  // ✅ Date অবজেক্টকে রিডেবল স্ট্রিংয়ে রূপান্তর করা হয়েছে যাতে React-এ ক্র্যাশ না করে
  const memberSinceText = createdAt
    ? createdAt.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null

  const lastUpdatedText = updatedAt
    ? updatedAt.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : 'Not available'

  return (
    <main className="min-h-screen bg-background">
      <div className="container-wrapper py-8 md:py-12 space-y-6">
        {/* Page Heading */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <UserRound className="size-4" />
              <span>Account</span>
              <span>/</span>
              <span>Profile</span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight">My Profile</h1>

            <p className="text-sm text-muted-foreground">
              Manage your personal information and account settings.
            </p>
          </div>

          {createdAt && (
            <p className="text-xs text-muted-foreground">
              Member since {createdAt.getFullYear()}
            </p>
          )}
        </div>

        {/* Profile Hero */}
        <Card className="relative overflow-hidden border-border/70 shadow-sm">
          <div className="absolute inset-x-0 top-0 h-32 bg-subtle-gradient" />

          <CardContent className="relative px-5 pb-6 pt-10 sm:px-8 sm:pt-12">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="min-w-0 space-y-5">
                <div className="flex size-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
                  <UserRound className="size-7" />
                </div>

                <div className="space-y-3">
                  <div className="space-y-1">
                    <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                      {user?.name || 'Unnamed User'}
                    </h2>

                    <p className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Mail className="size-4 shrink-0" />
                      <span className="truncate">{user?.email}</span>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-3 py-1 text-xs font-medium">
                      <UserRound className="size-3.5" />
                      Member
                    </span>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                        user?.emailVerified
                          ? 'bg-success/10 text-success'
                          : 'bg-warning/10 text-warning'
                      }`}
                    >
                      {user?.emailVerified ? (
                        <CheckCircle2 className="size-3.5" />
                      ) : (
                        <Clock3 className="size-3.5" />
                      )}

                      {user?.emailVerified
                        ? 'Verified Email'
                        : 'Email Not Verified'}
                    </span>
                  </div>
                </div>
              </div>

              <Button variant="outline" disabled className="shrink-0">
                Edit Profile
                <ArrowUpRight className="ml-2 size-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Main Content */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Personal Information */}
          <Card className="overflow-hidden lg:col-span-2">
            <CardHeader className="border-b border-border/70 bg-muted/20">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <UserRound className="size-5" />
                </div>

                <div className="space-y-1">
                  <CardTitle>Personal Information</CardTitle>
                  <CardDescription>
                    Your personal details and contact information.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="grid gap-6 p-5 sm:grid-cols-2 sm:p-6">
              <InfoItem
                icon={<UserRound />}
                label="Full Name"
                value={user?.name}
              />

              <InfoItem
                icon={<Mail />}
                label="Email Address"
                value={user?.email}
              />

              <InfoItem
                icon={<ShieldCheck />}
                label="Email Verification"
                value={user?.emailVerified ? 'Verified' : 'Not Verified'}
              />

              <InfoItem
                icon={<CalendarDays />}
                label="Member Since"
                value={memberSinceText}
              />
            </CardContent>
          </Card>

          {/* Account Overview */}
          <Card className="overflow-hidden">
            <CardHeader className="border-b border-border/70 bg-muted/20">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <ShieldCheck className="size-5" />
                </div>

                <div className="space-y-1">
                  <CardTitle>Account Overview</CardTitle>
                  <CardDescription>Account status and details.</CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-5 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-muted-foreground">
                  Account Status
                </span>

                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-success">
                  <CheckCircle2 className="size-4" />
                  Active
                </span>
              </div>

              <div className="h-px bg-border" />

              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-muted-foreground">
                  Email Status
                </span>

                <span className="text-sm font-medium">
                  {user?.emailVerified ? 'Verified' : 'Pending'}
                </span>
              </div>

              <div className="h-px bg-border" />

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <Fingerprint className="size-4 text-muted-foreground" />
                  User ID
                </div>

                <div className="rounded-xl border border-border bg-muted/40 p-3">
                  <p className="break-all font-mono text-xs leading-relaxed text-muted-foreground">
                    {user?.id}
                  </p>
                </div>
              </div>

              <div className="h-px bg-border" />

              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Last Updated</p>
                <p className="text-sm font-semibold">{lastUpdatedText}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Account Footer */}
        <div className="flex flex-col gap-2 rounded-xl border border-border/70 bg-muted/20 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <ShieldCheck className="size-4" />
            Your account information is securely managed.
          </div>

          <span className="text-xs text-muted-foreground">
            Account ID: {user?.id.slice(0, 8)}...
          </span>
        </div>
      </div>
    </main>
  )
}

function InfoItem({
  icon,
  label,
  value,
}: {
  icon: ReactNode
  label: string
  value: string | null | undefined
}) {
  return (
    <div className="group flex min-w-0 items-start gap-3">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-border bg-muted/50 text-muted-foreground transition-colors group-hover:border-primary/30 group-hover:bg-primary/5 group-hover:text-primary [&_svg]:size-5">
        {icon}
      </div>

      <div className="min-w-0 space-y-1.5 pt-0.5">
        <p className="text-xs font-medium text-muted-foreground">{label}</p>

        <p className="break-words text-sm font-semibold">
          {value || 'Not provided'}
        </p>
      </div>
    </div>
  )
}
