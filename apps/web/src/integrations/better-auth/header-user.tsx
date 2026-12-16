import { Button, buttonVariants } from '#/components/ui/button'
import { authClient } from '#/lib/auth-client'
import { queryClient } from '#/lib/query-client'
import { Link, useRouteContext, useRouter } from '@tanstack/react-router'
import { useTransition } from 'react'

export default function BetterAuthHeader() {
  const { session } = useRouteContext({ from: '__root__' })
  const router = useRouter()
  const [isPending, setTransitioning] = useTransition()

  if (session?.user) {
    return (
      <div className="flex items-center gap-2">
        {session.user.image && (
          <div className="h-8 w-8 bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center">
            <span className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
              {session.user.name?.charAt(0).toUpperCase() || 'U'}
            </span>
          </div>
        )}
        <Button className='w-full'
          disabled={isPending}
          onClick={() => {
            setTransitioning(async () => {
              await authClient.signOut()
              await queryClient.invalidateQueries({
                queryKey: ['auth', 'session'],
              })
              router.invalidate()
            })
          }}
          variant="destructive"
        >
          {isPending ? 'Signing out...' : 'Sign out'}
        </Button>
      </div>
    )
  }

  return (
    <Link to="/login" className={buttonVariants({ variant: 'secondary' })}>
      Sign in
    </Link>
  )
}
