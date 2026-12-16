import {
  HeadContent,
  Scripts,
  createRootRouteWithContext,
} from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'

import TanStackQueryDevtools from '../integrations/tanstack-query/devtools'

import appCss from '../styles.css?url'

import type { QueryClient } from '@tanstack/react-query'
import { QueryClientProvider, queryOptions } from '@tanstack/react-query'
import { queryClient } from '#/lib/query-client'
import { getServerSession } from '#/lib/auth-server'

export interface MyRouterContext {
  queryClient: QueryClient
}

const sessionQueryOptions = queryOptions({
  queryKey: ['auth', 'session'],
  queryFn: () => getServerSession(),
  staleTime: 1000 * 60 * 5, // ৫ মিনিট ক্যাশ থাকবে
})

export const Route = createRootRouteWithContext<MyRouterContext>()({
  beforeLoad: async ({ context }) => {
    const session =
      await context.queryClient.query(sessionQueryOptions)
    return { session }
  },
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'MSH School',
      },
      {
        name: 'description',
        content:
          'MSH School is a platform for managing school activities and resources.',
      },
      // og content

      { property: 'og:type', content: 'website' },
      { property: 'og:title', content: 'MSH School' },
      {
        property: 'og:description',
        content:
          'MSH School is a platform for managing school activities and resources.',
      },
      {
        property: 'og:image',
        content: `${import.meta.env.VITE_OG_IMAGE_URL}/MSH_LOGO.jpg`,
      },
      {
        property: 'og:url',
        // FIXME: 'https://example.com' should be replaced with the actual URL of the site.
        content: 'https://example.com',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <QueryClientProvider client={queryClient}>
          {children}
        </QueryClientProvider>
        {import.meta.env.DEV && (
          <TanStackDevtools
            config={{
              position: 'bottom-right',
            }}
            plugins={[
              {
                name: 'Tanstack Router',
                render: <TanStackRouterDevtoolsPanel />,
              },
              TanStackQueryDevtools,
            ]}
          />
        )}
        <Scripts />
      </body>
    </html>
  )
}
