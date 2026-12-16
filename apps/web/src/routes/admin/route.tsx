import { AppSidebar } from '#/components/app-sidebar'
import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '#/components/ui/breadcrumb'

import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from '#/components/ui/sidebar'
import { Separator } from '#/components/ui/separator'
import { getServerSession } from '#/lib/auth-server'

export const Route = createFileRoute('/admin')({
  beforeLoad: async () => {
    const session = await getServerSession()

    // লগইন না থাকলে সরাসরি /login-এ পাঠাবে
    if (!session?.user) {
      throw redirect({ to: '/login' })
    }

    // (ভবিষ্যতে role যোগ করলে) admin বা teacher না হলে হোমে পাঠাবে:
    // if (session.user.role !== 'admin' && session.user.role !== 'teacher') {
    //   throw redirect({ to: '/' })
    // }

    return { user: session.user }
  },
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="flex h-full w-full flex-col md:flex-row">
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset >
          <header className="sticky top-0 flex h-16 shrink-0 items-center gap-2 border-b bg-background px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="hidden md:block">
                  <BreadcrumbLink href="#">
                    Build Your Application
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden md:block" />
                <BreadcrumbItem>
                  <BreadcrumbPage>Data Fetching</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </header>
          <Outlet />
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}
