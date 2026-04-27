import { useQuery } from '@tanstack/react-query'
import { fetchFlavors } from '@/lib/flavors'

export function useFlavors() {
  return useQuery({
    queryKey: ['flavors'],
    queryFn: fetchFlavors,
  })
}
