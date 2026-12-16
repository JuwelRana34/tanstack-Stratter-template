import { createWebAuthClient } from '@repo/auth/client'

const AUTH_BASE_URL =
  typeof window !== 'undefined' && import.meta.env.DEV
    ? window.location.origin // যেমন ফোনে http://192.168.0.105:3000 (Vite proxy হয়ে 8787-এ যাবে)
    : import.meta.env.VITE_API_URL || 'http://localhost:8787'

export const authClient = createWebAuthClient(AUTH_BASE_URL)

// export const authClient = createWebAuthClient(
//   import.meta.env.VITE_API_URL || 'http://localhost:8787',
// )

export const {
  signIn,
  signUp,
  useSession,
  signOut,
  requestPasswordReset,
  resetPassword,
} = authClient
