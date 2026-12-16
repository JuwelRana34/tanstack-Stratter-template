import {
  useQuery,
  useMutation,
  useQueryClient,
  type UseQueryOptions,
  type QueryKey,
} from '@tanstack/react-query'
import { apiFetch } from '#/lib/fetcher'

// Reusable GET hook
export function useApiQuery<TData>(
  queryKey: QueryKey,
  endpoint: string,
  options?: Omit<UseQueryOptions<TData, Error>, 'queryKey' | 'queryFn'>,
) {
  return useQuery<TData, Error>({
    queryKey,
    queryFn: () => apiFetch<TData>(endpoint),
    ...options,
  })
}

// Reusable Mutation hook (POST, PATCH, PUT, DELETE)
interface ApiMutationOptions<TData, TVariables> {
  endpoint: string | ((variables: TVariables) => string)
  method?: 'POST' | 'PATCH' | 'PUT' | 'DELETE'
  invalidateKeys?: QueryKey[]
  getBody?: (variables: TVariables) => unknown
  onSuccess?: (data: TData, variables: TVariables) => void
}

export function useApiMutation<TData, TVariables = void>({
  endpoint,
  method = 'POST',
  invalidateKeys = [],
  getBody,
  onSuccess,
}: ApiMutationOptions<TData, TVariables>) {
  const queryClient = useQueryClient()

  return useMutation<TData, Error, TVariables>({
    mutationFn: (variables) => {
      const url =
        typeof endpoint === 'function' ? endpoint(variables) : endpoint
      const body = getBody
        ? getBody(variables)
        : method !== 'DELETE'
          ? variables
          : undefined

      return apiFetch<TData>(url, {
        method,
        ...(body !== undefined ? { json: body } : {}),
      })
    },
    onSuccess: (data, variables) => {
      invalidateKeys.forEach((key) => {
        queryClient.invalidateQueries({ queryKey: key })
      })
      onSuccess?.(data, variables)
    },
  })
}
