interface ProgressBarProps {
  current: number
  target: number
}

export function ProgressBar({ current, target }: ProgressBarProps) {
  const pct = target > 0 ? Math.min(100, Math.round((current / target) * 100)) : 0
  return (
    <div>
      <p className="text-xs opacity-80 mb-1.5">銀エンゼル進捗 {current} / {target}</p>
      <div className="bg-white/20 rounded-full h-2.5 overflow-hidden">
        <div
          className="bg-silver h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
