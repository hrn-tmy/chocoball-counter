import { useQuery } from '@tanstack/react-query'
import { fetchRecords } from '@/lib/records'
import type { FilterState } from '@/types/record'

export function useRecords(page: number, filter: FilterState) {
  return useQuery({
    queryKey: ['records', page, filter],
    queryFn: () => fetchRecords(page, filter),
  })
}
