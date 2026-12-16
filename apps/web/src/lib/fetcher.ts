// const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8787'

const BASE_URL =
  typeof window === 'undefined'
    ? import.meta.env.VITE_API_URL || 'http://localhost:8787'
    : import.meta.env.DEV
      ? ''
      : import.meta.env.VITE_API_URL || ''
      
interface FetchOptions extends RequestInit {
  json?: unknown
}

export async function apiFetch<T>(
  endpoint: string,
  options: FetchOptions = {},
): Promise<T> {
  const { json, headers, ...rest } = options

  const res = await fetch(`${BASE_URL}/api${endpoint}`, {
    ...rest,
    credentials: 'include',
    headers: {
      ...(json ? { 'Content-Type': 'application/json' } : {}),
      ...headers,
    },
    body: json ? JSON.stringify(json) : rest.body,
  })

  const data = await res.json().catch(() => ({}))

  if (!res.ok) {
    throw new Error(
      (data as { message?: string }).message || `Request failed: ${res.status}`,
    )
  }

  return data as T
}
