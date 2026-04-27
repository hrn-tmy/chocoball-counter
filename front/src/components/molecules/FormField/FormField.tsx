interface FormFieldProps {
  label: string
  htmlFor?: string
  children: React.ReactNode
}

export function FormField({ label, htmlFor, children }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-sm opacity-80">{label}</label>
      {children}
    </div>
  )
}
