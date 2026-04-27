import type { Angel } from '@/types/angel'

export const PER_PAGE = 20

export const ANGEL_OPTIONS: { value: Angel; label: string }[] = [
  { value: 'なし', label: 'なし' },
  { value: '銀', label: '銀' },
  { value: '金', label: '金' },
]
