import { StatItem } from '@/components/molecules/StatItem/StatItem'
import { ProgressBar } from '@/components/atoms/ProgressBar/ProgressBar'
import type { RecordSummary } from '@/types/record'

interface SummaryCardProps {
  summary: RecordSummary
}

export function SummaryCard({ summary }: SummaryCardProps) {
  return (
    <div className="bg-brown-card rounded-xl px-5 py-4 mb-6 shadow-md">
      <div className="flex gap-5 mb-3">
        <StatItem label="累計" value={summary.total} />
        <StatItem label="金エンゼル" value={summary.goldCount} variant="gold" />
        <StatItem label="銀エンゼル" value={summary.silverCount} variant="silver" />
      </div>
      <ProgressBar current={summary.silverCount} target={summary.silverTarget} />
    </div>
  )
}
