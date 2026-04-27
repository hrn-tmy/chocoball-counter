import { Checkbox } from '@/components/atoms/Checkbox/Checkbox'

interface CheckboxGroupProps {
  label: string
  options: { value: number | string; label: string }[]
  selected: (number | string)[]
  onChange: (selected: (number | string)[]) => void
}

export function CheckboxGroup({ label, options, selected, onChange }: CheckboxGroupProps) {
  const toggle = (value: number | string) => {
    if (selected.includes(value)) {
      onChange(selected.filter(v => v !== value))
    } else {
      onChange([...selected, value])
    }
  }

  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-sm opacity-80">{label}</span>
      <div className="flex gap-3 flex-wrap">
        {options.map(opt => (
          <Checkbox
            key={opt.value}
            id={`cb-${label}-${opt.value}`}
            label={opt.label}
            checked={selected.includes(opt.value)}
            onChange={() => toggle(opt.value)}
          />
        ))}
      </div>
    </div>
  )
}
