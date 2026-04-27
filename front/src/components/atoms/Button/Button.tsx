interface ButtonProps {
  variant?: 'primary' | 'danger' | 'cancel' | 'ghost'
  type?: 'button' | 'submit'
  disabled?: boolean
  onClick?: () => void
  children: React.ReactNode
  className?: string
}

const variantClass: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: 'bg-brown-light hover:bg-brown-dark text-white',
  danger:  'bg-danger hover:opacity-90 text-white',
  cancel:  'bg-white/10 hover:bg-white/20 text-white',
  ghost:   'bg-transparent hover:bg-white/10 text-white',
}

export function Button({ variant = 'primary', type = 'button', disabled, onClick, children, className = '' }: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-sm font-bold transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-default ${variantClass[variant]} ${className}`}
    >
      {children}
    </button>
  )
}
