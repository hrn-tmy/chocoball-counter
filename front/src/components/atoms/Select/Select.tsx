interface SelectOption {
  value: number | string
  label: string
}

interface SelectProps {
  value: number | string
  onChange: (value: string) => void
  options: SelectOption[]
  placeholder?: string
  id?: string
}

export function Select({ value, onChange, options, placeholder, id }: SelectProps) {
  return (
    <div className="relative">
      <select
        id={id}
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full appearance-none bg-white/10 text-white rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-white/30 pr-8"
      >
        {placeholder && <option value={0} disabled>{placeholder}</option>}
        {options.map(opt => (
          <option key={opt.value} value={opt.value} className="bg-brown-main text-white">
            {opt.label}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-white/60 text-xs">▼</span>
    </div>
  )
}
