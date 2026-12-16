import { LoginForm } from '#/components/login-form'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth/login/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="flex min-h-screen flex-col md:items-center md:justify-center mt-8 md:mt-0 p-2">
     
        <LoginForm />

    </div>
  )
}
