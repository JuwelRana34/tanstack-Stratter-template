
import { NavbarLayout } from '#/components/shared/navbar'
import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/_public')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div>
      <NavbarLayout>
        <Outlet />
      </NavbarLayout>
    </div>
  )
}
