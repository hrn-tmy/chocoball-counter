import { useQuery } from '@tanstack/react-query'
import { fetchNicknames } from '@/lib/nicknames'

export function useNicknames() {
  return useQuery({
    queryKey: ['nicknames'],
    queryFn: fetchNicknames,
  })
}
