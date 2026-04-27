import { useQuery } from '@tanstack/react-query'
import { fetchSummary } from '@/lib/records'

export function useSummary() {
  return useQuery({
    queryKey: ['summary'],
    queryFn: fetchSummary,
  })
}
