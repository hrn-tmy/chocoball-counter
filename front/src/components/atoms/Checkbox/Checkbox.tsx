interface CheckboxProps {
  checked: boolean
  onChange: (checked: boolean) => void
  id?: string
  label?: string
}

export function Checkbox({ checked, onChange, id, label }: CheckboxProps) {
  return (
    <label htmlFor={id} className="flex items-center gap-2 cursor-pointer select-none text-sm text-white">
      <input
        type="checkbox"
        id={id}
        checked={checked}
        onChange={e => onChange(e.target.checked)}
        className="accent-brown-light w-4 h-4"
      />
      {label}
    </label>
  )
}
