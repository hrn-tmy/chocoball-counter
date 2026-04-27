interface RadioProps {
  value: string
  checked: boolean
  onChange: (value: string) => void
  id?: string
  label?: string
  name?: string
}

export function Radio({ value, checked, onChange, id, label, name }: RadioProps) {
  return (
    <label htmlFor={id} className="flex items-center gap-2 cursor-pointer select-none text-sm text-white">
      <input
        type="radio"
        id={id}
        name={name}
        value={value}
        checked={checked}
        onChange={e => onChange(e.target.value)}
        className="accent-brown-light w-4 h-4"
      />
      {label}
    </label>
  )
}
