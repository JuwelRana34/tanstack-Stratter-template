export const createQueryKeys = (feature: string) => ({
  all: [feature] as const,
  lists: () => [feature, 'list'] as const,
  list: (filters?: Record<string, unknown>) =>
    [feature, 'list', filters] as const,
  details: () => [feature, 'detail'] as const,
  detail: (id: string) => [feature, 'detail', id] as const,
})

// ফিচার অনুযায়ী কী (Key) জেনারেট করুন:
export const userKeys = createQueryKeys('users')
// export const noticeKeys = createQueryKeys("notices");
