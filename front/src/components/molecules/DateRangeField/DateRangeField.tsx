import { Input } from '@/components/atoms/Input/Input'

interface DateRangeFieldProps {
  label: string
  from: string
  to: string
  onFromChange: (value: string) => void
  onToChange: (value: string) => void
}

export function DateRangeField({ label, from, to, onFromChange, onToChange }: DateRangeFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-sm opacity-80">{label}</span>
      <div className="flex items-center gap-2">
        <Input type="date" value={from} onChange={onFromChange} />
        <span className="text-sm opacity-60 shrink-0">〜</span>
        <Input type="date" value={to} onChange={onToChange} />
      </div>
    </div>
  )
}
