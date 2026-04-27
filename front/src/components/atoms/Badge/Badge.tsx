import type { Angel } from '@/types/angel'

interface BadgeProps {
  angel: Angel
}

const angelClass: Record<Angel, string> = {
  'なし': 'bg-white/15 text-white',
  '銀':   'bg-silver text-gray-800',
  '金':   'bg-gold text-gray-800',
}

export function Badge({ angel }: BadgeProps) {
  return (
    <span className={`text-xs font-bold px-2 py-0.5 rounded-full shrink-0 ${angelClass[angel]}`}>
      {angel}
    </span>
  )
}
