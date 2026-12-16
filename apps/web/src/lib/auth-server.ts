// apps/web/src/lib/auth-server.ts
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const getServerSession = createServerFn({ method: 'GET' }).handler(
  async () => {
    const headers = getRequestHeaders()
    const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:8787'

    const res = await fetch(`${baseUrl}/api/auth/get-session`, {
      headers: {
        cookie: headers.get('cookie') ?? '',
      },
    })

    if (!res.ok) return null
    return res.json()
  },
)
