import { Radio } from '@/components/atoms/Radio/Radio'

interface RadioGroupProps {
  label: string
  name: string
  value: string
  options: { value: string; label: string }[]
  onChange: (value: string) => void
}

export function RadioGroup({ label, name, value, options, onChange }: RadioGroupProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-sm opacity-80">{label}</span>
      <div className="flex gap-4 flex-wrap">
        {options.map(opt => (
          <Radio
            key={opt.value}
            id={`${name}-${opt.value}`}
            name={name}
            value={opt.value}
            label={opt.label}
            checked={value === opt.value}
            onChange={onChange}
          />
        ))}
      </div>
    </div>
  )
}
