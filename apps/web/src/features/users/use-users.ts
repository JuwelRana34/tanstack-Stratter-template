import type { User } from '@repo/db'
import type {
  ApiResponse,
  CreateUserInput,
  UpdateUserInput,
} from '@repo/validator'
import { useApiMutation, useApiQuery } from '#/hooks/use-api'
import { userKeys } from '#/lib/query-keys'

export function useUsers() {
  return useApiQuery<ApiResponse<User[]>>(userKeys.lists(), '/users')
}

export function useUser(id: string) {
  return useApiQuery<ApiResponse<User>>(userKeys.detail(id), `/users/${id}`, {
    enabled: Boolean(id),
  })
}

export function useCreateUser() {
  return useApiMutation<ApiResponse<User>, CreateUserInput>({
    endpoint: '/users',
    method: 'POST',
    invalidateKeys: [userKeys.lists()],
  })
}

export function useUpdateUser() {
  return useApiMutation<
    ApiResponse<User>,
    { id: string; data: UpdateUserInput }
  >({
    endpoint: ({ id }) => `/users/${id}`,
    method: 'PATCH',
    getBody: ({ data }) => data,
    invalidateKeys: [userKeys.all],
  })
}

export function useDeleteUser() {
  return useApiMutation<ApiResponse<{ id: string }>, string>({
    endpoint: (id) => `/users/${id}`,
    method: 'DELETE',
    invalidateKeys: [userKeys.lists()],
  })
}
