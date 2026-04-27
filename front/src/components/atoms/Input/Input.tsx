interface InputProps {
  type?: 'text' | 'date'
  value: string
  onChange: (value: string) => void
  placeholder?: string
  id?: string
}

export function Input({ type = 'text', value, onChange, placeholder, id }: InputProps) {
  return (
    <input
      id={id}
      type={type}
      value={value}
      placeholder={placeholder}
      onChange={e => onChange(e.target.value)}
      className="w-full bg-white/10 text-white placeholder-white/40 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-white/30"
    />
  )
}
