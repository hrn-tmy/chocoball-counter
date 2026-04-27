interface StatItemProps {
  label: string
  value: number
  variant?: 'default' | 'gold' | 'silver'
}

const valueClass: Record<NonNullable<StatItemProps['variant']>, string> = {
  default: 'text-white',
  gold:    'text-gold',
  silver:  'text-silver',
}

export function StatItem({ label, value, variant = 'default' }: StatItemProps) {
  return (
    <div>
      <p className="text-xs opacity-75 mb-0.5">{label}</p>
      <p className={`text-2xl font-bold ${valueClass[variant]}`}>{value}</p>
    </div>
  )
}
